import {
  FETCH_PATIENTS,
  FETCH_PATIENTS_SUCCESS,
  FETCH_PATIENTS_FAILURE,
  SET_CURRENT_PAGE,
  FETCH_PATIENT_DETAILS,
  FETCH_PATIENT_DETAILS_SUCCESS,
  FETCH_PATIENT_DETAILS_FAILURE,
  CLEAR_PATIENT_DETAILS,
  SUBMIT_PATIENT_FORM,
  FORM_SUBMIT_SUCCESS,
  FORM_SUBMIT_FAILURE,
  QUEUE_PATIENT_FORM,
  QUEUE_ITEM_SENT,
  SET_ONLINE,
  SET_OFFLINE,
} from './actions';

export const PATIENTS_PER_PAGE = 5;

// ─────────────────────────────────────────────────────────────────────────────
// INITIAL STATE
// ─────────────────────────────────────────────────────────────────────────────
const initialState = {
  // Feature 1 – Pagination
  currentPage:     1,
  pageCache:       {},   // { [pageNumber]: Patient[] }
  totalPatients:   0,
  loadingPatients: false,
  patientsError:   null,

  // Feature 3 – Patient Details
  selectedPatient: null,
  loadingDetails:  false,
  detailsError:    null,

  // Feature 2 – Form
  formSubmitting: false,
  formSuccess:    false,
  formError:      null,

  // Feature 2 – Offline Queue
  offlineQueue: [], // [{ name, age, disease, doctorAssigned, _queuedAt }]

  // Network
  isOnline: navigator.onLine,
};

// ─────────────────────────────────────────────────────────────────────────────
// REDUCER
// ─────────────────────────────────────────────────────────────────────────────
const reducer = (state = initialState, action) => {
  switch (action.type) {

    // ── Patient List ────────────────────────────────────────────────────────
    case FETCH_PATIENTS:
      return { ...state, loadingPatients: true, patientsError: null };

    case FETCH_PATIENTS_SUCCESS: {
      const { page, data } = action.payload;
      return {
        ...state,
        loadingPatients: false,
        totalPatients: data.total,
        pageCache: { ...state.pageCache, [page]: data.patients },
      };
    }

    case FETCH_PATIENTS_FAILURE:
      return { ...state, loadingPatients: false, patientsError: action.payload.error };

    case SET_CURRENT_PAGE:
      return { ...state, currentPage: action.payload.page };

    // ── Patient Details ─────────────────────────────────────────────────────
    case FETCH_PATIENT_DETAILS:
      return { ...state, loadingDetails: true, detailsError: null, selectedPatient: null };

    case FETCH_PATIENT_DETAILS_SUCCESS:
      return { ...state, loadingDetails: false, selectedPatient: action.payload.data };

    case FETCH_PATIENT_DETAILS_FAILURE:
      return { ...state, loadingDetails: false, detailsError: action.payload.error };

    case CLEAR_PATIENT_DETAILS:
      return { ...state, selectedPatient: null, detailsError: null };

    // ── Form ────────────────────────────────────────────────────────────────
    case SUBMIT_PATIENT_FORM:
      return { ...state, formSubmitting: true, formSuccess: false, formError: null };

    case FORM_SUBMIT_SUCCESS:
      return { ...state, formSubmitting: false, formSuccess: true };

    case FORM_SUBMIT_FAILURE:
      return { ...state, formSubmitting: false, formError: action.payload };

    // ── Offline Queue ───────────────────────────────────────────────────────
    case QUEUE_PATIENT_FORM:
      return {
        ...state,
        formSubmitting: false,
        offlineQueue: [
          ...state.offlineQueue,
          { ...action.payload, _queuedAt: new Date().toISOString() },
        ],
      };

    case QUEUE_ITEM_SENT:
      // Remove the item at index 0 (we always flush from the front)
      return {
        ...state,
        offlineQueue: state.offlineQueue.filter((_, i) => i !== 0),
      };

    // ── Network ─────────────────────────────────────────────────────────────
    case SET_ONLINE:
      return { ...state, isOnline: true };

    case SET_OFFLINE:
      return { ...state, isOnline: false };

    default:
      return state;
  }
};

// ─────────────────────────────────────────────────────────────────────────────
// SELECTORS
// ─────────────────────────────────────────────────────────────────────────────
export const selectCurrentPagePatients = (state) =>
  state.patients.pageCache[state.patients.currentPage] || [];

export const selectTotalPages = (state) =>
  Math.ceil(state.patients.totalPatients / PATIENTS_PER_PAGE);

export const selectIsPageCached = (state, page) =>
  Boolean(state.patients.pageCache[page]);

export default reducer;
