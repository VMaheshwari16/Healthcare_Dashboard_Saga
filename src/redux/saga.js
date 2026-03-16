/**
 * ROOT SAGA
 *
 * Feature 1 – Pagination with background prefetch
 *   · fetchPatientsSaga   → checks cache first, calls API, forks prefetchNextPage
 *   · prefetchNextPage    → silently pre-warms the next page after a short delay
 *
 * Feature 2 – Offline form queue
 *   · submitPatientFormSaga → checks isOnline; queues or submits
 *   · attemptFormSubmit     → 3 retries with exponential back-off
 *   · flushOfflineQueueSaga → drains offlineQueue[] one item at a time
 *   · watchNetwork          → event-channel listener; auto-flushes on reconnect
 *
 * Feature 3 – Request cancellation
 *   · fetchPatientDetailsSaga under takeLatest → auto-cancels previous task
 *   · race(result, timeout) adds a 8-second hard timeout
 */

import {
  all, call, cancel, delay, fork, put, race,
  select, take, takeEvery, takeLatest,
} from 'redux-saga/effects';
import { eventChannel } from 'redux-saga';

import { mockApi } from '../utils/mockApi';
import {
  FETCH_PATIENTS,
  FETCH_PATIENT_DETAILS,
  SUBMIT_PATIENT_FORM,
  FLUSH_OFFLINE_QUEUE,
  fetchPatientsSuccess,
  fetchPatientsFailure,
  fetchPatientDetailsSuccess,
  fetchPatientDetailsFailure,
  formSubmitSuccess,
  formSubmitFailure,
  queuePatientForm,
  setCurrentPage,
  queueItemSent,
  queueItemFailed,
  setOnline,
  setOffline,
} from './actions';
import { PATIENTS_PER_PAGE } from './reducer';

// ─────────────────────────────────────────────────────────────────────────────
// FEATURE 1 – PAGINATION + PREFETCH
// ─────────────────────────────────────────────────────────────────────────────

function* fetchPatientsSaga(action) {
  const { page } = action.payload;

  // ── Cache hit: skip API call, just update current page ───────────────────
  const cached = yield select((s) => s.patients.pageCache[page]);
  if (cached) {
    console.log(`[Saga] Page ${page} served from cache ⚡`);
    yield put(setCurrentPage(page));
    yield fork(prefetchNextPage, page);
    return;
  }

  // ── Cache miss: fetch from API ────────────────────────────────────────────
  try {
    const { result, timeout } = yield race({
      result:  call(mockApi.fetchPatients, page),
      timeout: delay(10_000),
    });

    if (timeout) throw new Error('Request timed out after 10 s');

    yield put(fetchPatientsSuccess(page, result));
    yield put(setCurrentPage(page));
    console.log(`[Saga] Page ${page} fetched from API ✓`);

    // Kick off background prefetch for next page
    yield fork(prefetchNextPage, page);
  } catch (err) {
    yield put(fetchPatientsFailure(err.message));
    console.error(`[Saga] fetchPatients page ${page} failed:`, err.message);
  }
}

function* prefetchNextPage(currentPage) {
  const totalPatients = yield select((s) => s.patients.totalPatients);
  const totalPages    = Math.ceil(totalPatients / PATIENTS_PER_PAGE);
  const nextPage      = currentPage + 1;

  if (nextPage > totalPages) return;

  const alreadyCached = yield select((s) => Boolean(s.patients.pageCache[nextPage]));
  if (alreadyCached) return;

  // Small delay so the prefetch doesn't compete with current render
  yield delay(400);

  try {
    const data = yield call(mockApi.fetchPatients, nextPage);
    yield put(fetchPatientsSuccess(nextPage, data));
    console.log(`[Saga] Prefetched page ${nextPage} in background ✓`);
  } catch (err) {
    // Prefetch failure is silent – user can still navigate and we'll fetch on demand
    console.warn(`[Saga] Prefetch page ${nextPage} failed (silent):`, err.message);
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// FEATURE 3 – PATIENT DETAILS WITH CANCELLATION
// ─────────────────────────────────────────────────────────────────────────────
// takeLatest in the watcher automatically cancels the previous task when a new
// FETCH_PATIENT_DETAILS action arrives.  We also guard with race/timeout.

function* fetchPatientDetailsSaga(action) {
  const { id } = action.payload;
  console.log(`[Saga] Fetching details for patient #${id} (previous task cancelled if running)`);

  try {
    const { result, timeout } = yield race({
      result:  call(mockApi.fetchPatientDetails, id),
      timeout: delay(8_000),
    });

    if (timeout) throw new Error('Details request timed out after 8 s');

    yield put(fetchPatientDetailsSuccess(result));
    console.log(`[Saga] Patient #${id} details loaded ✓`);
  } catch (err) {
    // When takeLatest cancels the task the generator is thrown a
    // SagaCancellationException – we don't want to dispatch an error then.
    if (err && err.message !== 'Task cancelled') {
      yield put(fetchPatientDetailsFailure(err.message));
    }
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// FEATURE 2 – OFFLINE FORM QUEUE
// ─────────────────────────────────────────────────────────────────────────────

function* submitPatientFormSaga(action) {
  const isOnline = yield select((s) => s.patients.isOnline);

  if (!isOnline) {
    console.log('[Saga] Offline – queuing form submission');
    yield put(queuePatientForm(action.payload));
    return;
  }

  yield call(attemptFormSubmit, action.payload);
}

function* attemptFormSubmit(formData, maxRetries = 3) {
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const { result, timeout } = yield race({
        result:  call(mockApi.registerPatient, formData),
        timeout: delay(8_000),
      });

      if (timeout) throw new Error('Form submission timed out');

      yield put(formSubmitSuccess(result));
      console.log(`[Saga] Form submitted on attempt ${attempt} ✓`);
      return;
    } catch (err) {
      console.warn(`[Saga] Form attempt ${attempt}/${maxRetries} failed: ${err.message}`);
      if (attempt < maxRetries) {
        // Exponential back-off: 1 s, 2 s, 4 s …
        yield delay(1_000 * attempt);
      } else {
        yield put(formSubmitFailure(`${err.message} (failed after ${maxRetries} attempts)`));
      }
    }
  }
}

/** Drain the offline queue one item at a time */
function* flushOfflineQueueSaga() {
  const queue = yield select((s) => s.patients.offlineQueue);
  console.log(`[Saga] Flushing ${queue.length} queued submission(s)`);

  for (let i = 0; i < queue.length; i++) {
    // Always read index 0 because we remove items from the front as they succeed
    const currentQueue = yield select((s) => s.patients.offlineQueue);
    const item = currentQueue[0];
    if (!item) break;

    try {
      yield call(mockApi.registerPatient, item);
      yield put(queueItemSent(0));
      console.log(`[Saga] Queued item sent ✓ (${currentQueue.length - 1} remaining)`);
      yield delay(150); // brief pause between submissions
    } catch (err) {
      console.warn('[Saga] Queued item failed:', err.message);
      yield put(queueItemFailed(0));
      break; // stop flushing on error; will retry on next reconnect
    }
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// NETWORK STATUS CHANNEL
// ─────────────────────────────────────────────────────────────────────────────

function createNetworkChannel() {
  return eventChannel((emit) => {
    const onOnline  = () => emit({ type: 'ONLINE'  });
    const onOffline = () => emit({ type: 'OFFLINE' });
    window.addEventListener('online',  onOnline);
    window.addEventListener('offline', onOffline);
    return () => {
      window.removeEventListener('online',  onOnline);
      window.removeEventListener('offline', onOffline);
    };
  });
}

function* watchNetwork() {
  const channel = yield call(createNetworkChannel);
  while (true) {
    const event = yield take(channel);
    if (event.type === 'ONLINE') {
      yield put(setOnline());
      console.log('[Saga] Network restored – checking offline queue…');
      const queue = yield select((s) => s.patients.offlineQueue);
      if (queue.length > 0) {
        yield call(flushOfflineQueueSaga);
      }
    } else {
      yield put(setOffline());
      console.log('[Saga] Network lost – submissions will be queued');
    }
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// ROOT SAGA
// ─────────────────────────────────────────────────────────────────────────────
export default function* rootSaga() {
  yield all([
    // Feature 1 – pagination (takeEvery so each page click creates a fresh task)
    takeEvery(FETCH_PATIENTS, fetchPatientsSaga),

    // Feature 3 – takeLatest cancels the previous detail request automatically
    takeLatest(FETCH_PATIENT_DETAILS, fetchPatientDetailsSaga),

    // Feature 2 – form & queue
    takeEvery(SUBMIT_PATIENT_FORM, submitPatientFormSaga),
    takeEvery(FLUSH_OFFLINE_QUEUE, flushOfflineQueueSaga),

    // Network listener
    fork(watchNetwork),
  ]);
}
