import {
  SET_APP_ERROR,
  SET_LOADING_VISIBLE,
  SET_SUCCESS_VISIBLE,
  SET_ACTION_CONFIRMATION_VISIBLE,
  SET_SCAN_CODE_VISIBLE,
  SET_SCAN_CODE_DATA,
  SET_SCANNED_DATA,
  SET_ENABLE_NOTIFICATION,
  SET_LOADING_RESORT,
} from '../constants';

export const setAppError = (error:any) => {
  return {
    type: SET_APP_ERROR,
    payload: error,
  };
};

export const setSuccessVisible = (error:any) => {
  return {
    type: SET_SUCCESS_VISIBLE,
    payload: error,
  };
};

export const setEnableNotification = (error:any) => {
  return {
    type: SET_ENABLE_NOTIFICATION,
    payload: error,
  };
};

export const setLoadingVisible = (error:any) => {
  return {
    type: SET_LOADING_VISIBLE,
    payload: error,
  };
};

export const setLoadingResort = (value:any) => {
  return {
    type: SET_LOADING_RESORT,
    payload: value,
  };
};

export const setActionConfirmationVisible = (error: any) => {
  return {
    type: SET_ACTION_CONFIRMATION_VISIBLE,
    payload: error,
  };
};

export const setScanCodeVisible = (error: any) => {
  return {
    type: SET_SCAN_CODE_VISIBLE,
    payload: error,
  };
};

export const setScanCodeData = (error: any) => {
  return {
    type: SET_SCAN_CODE_DATA,
    payload: error,
  };
};

export const setScannedData = (error: any) => {
  return {
    type: SET_SCANNED_DATA,
    payload: error,
  };
};
