// ─────────────────────────────────────────────────────────────────────────────
// ACTION TYPE CONSTANTS
// ─────────────────────────────────────────────────────────────────────────────

// Feature 1 – Patient List / Pagination
export const FETCH_PATIENTS         = 'FETCH_PATIENTS';
export const FETCH_PATIENTS_SUCCESS = 'FETCH_PATIENTS_SUCCESS';
export const FETCH_PATIENTS_FAILURE = 'FETCH_PATIENTS_FAILURE';
export const SET_CURRENT_PAGE       = 'SET_CURRENT_PAGE';

// Feature 3 – Patient Details (with cancellation via takeLatest)
export const FETCH_PATIENT_DETAILS         = 'FETCH_PATIENT_DETAILS';
export const FETCH_PATIENT_DETAILS_SUCCESS = 'FETCH_PATIENT_DETAILS_SUCCESS';
export const FETCH_PATIENT_DETAILS_FAILURE = 'FETCH_PATIENT_DETAILS_FAILURE';
export const CLEAR_PATIENT_DETAILS         = 'CLEAR_PATIENT_DETAILS';

// Feature 2 – Patient Form / Offline Queue
export const SUBMIT_PATIENT_FORM = 'SUBMIT_PATIENT_FORM';
export const FORM_SUBMIT_SUCCESS = 'FORM_SUBMIT_SUCCESS';
export const FORM_SUBMIT_FAILURE = 'FORM_SUBMIT_FAILURE';
export const QUEUE_PATIENT_FORM  = 'QUEUE_PATIENT_FORM';
export const FLUSH_OFFLINE_QUEUE = 'FLUSH_OFFLINE_QUEUE';
export const QUEUE_ITEM_SENT     = 'QUEUE_ITEM_SENT';
export const QUEUE_ITEM_FAILED   = 'QUEUE_ITEM_FAILED';

// Network Status
export const SET_ONLINE  = 'SET_ONLINE';
export const SET_OFFLINE = 'SET_OFFLINE';

// ─────────────────────────────────────────────────────────────────────────────
// ACTION CREATORS
// ─────────────────────────────────────────────────────────────────────────────

// Patient List
export const fetchPatients        = (page)        => ({ type: FETCH_PATIENTS,         payload: { page } });
export const fetchPatientsSuccess = (page, data)  => ({ type: FETCH_PATIENTS_SUCCESS, payload: { page, data } });
export const fetchPatientsFailure = (error)       => ({ type: FETCH_PATIENTS_FAILURE, payload: { error } });
export const setCurrentPage       = (page)        => ({ type: SET_CURRENT_PAGE,       payload: { page } });

// Patient Details
export const fetchPatientDetails        = (id)    => ({ type: FETCH_PATIENT_DETAILS,         payload: { id } });
export const fetchPatientDetailsSuccess = (data)  => ({ type: FETCH_PATIENT_DETAILS_SUCCESS, payload: { data } });
export const fetchPatientDetailsFailure = (error) => ({ type: FETCH_PATIENT_DETAILS_FAILURE, payload: { error } });
export const clearPatientDetails        = ()      => ({ type: CLEAR_PATIENT_DETAILS });

// Patient Form
export const submitPatientForm = (formData) => ({ type: SUBMIT_PATIENT_FORM, payload: formData });
export const formSubmitSuccess = (data)     => ({ type: FORM_SUBMIT_SUCCESS,  payload: data });
export const formSubmitFailure = (error)    => ({ type: FORM_SUBMIT_FAILURE,  payload: error });
export const queuePatientForm  = (formData) => ({ type: QUEUE_PATIENT_FORM,   payload: formData });
export const flushOfflineQueue = ()         => ({ type: FLUSH_OFFLINE_QUEUE });
export const queueItemSent     = (index)    => ({ type: QUEUE_ITEM_SENT,      payload: { index } });
export const queueItemFailed   = (index)    => ({ type: QUEUE_ITEM_FAILED,    payload: { index } });

// Network
export const setOnline  = () => ({ type: SET_ONLINE });
export const setOffline = () => ({ type: SET_OFFLINE });
