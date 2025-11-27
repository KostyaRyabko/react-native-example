import {
  SET_APP_ERROR,
  SET_LOADING_VISIBLE,
  SET_LOADING_RESORT,
  SET_SUCCESS_VISIBLE,
  SET_ACTION_CONFIRMATION_VISIBLE,
  SET_SCAN_CODE_VISIBLE,
  SET_SCAN_CODE_DATA,
  SET_SCANNED_DATA,
  SET_ENABLE_NOTIFICATION
} from '../constants';

const initialState = {
  error: null,
  success: null,
  loadingVisible: false,
  actionConfirmationVisible: false,
  scanCodeVisible: false,
  scanCodeData: null,
  scannedData: null,
  loadingResort: false,
  isEnableNotification: true,
};

const common = (state = initialState, action) => {
  switch (action.type) {
    case SET_APP_ERROR: {
      return {
        ...state,
        error: action.payload,
      };
    }
    case SET_LOADING_VISIBLE: {
      return {
        ...state,
        loadingVisible: action.payload,
      };
    }
    case SET_LOADING_RESORT: {
      return {
        ...state,
        loadingResort: action.payload,
      };
    }
    case SET_SUCCESS_VISIBLE: {
      return {
        ...state,
        success: action.payload,
      };
    }
    case SET_ACTION_CONFIRMATION_VISIBLE: {
      return {
        ...state,
        actionConfirmationVisible: action.payload,
      };
    }
    case SET_SCAN_CODE_VISIBLE: {
      return {
        ...state,
        scanCodeVisible: action.payload,
      };
    }
    case SET_SCAN_CODE_DATA: {
      return {
        ...state,
        scanCodeData: action.payload,
      };
    }
    case SET_SCANNED_DATA: {
      return {
        ...state,
        scannedData: action.payload,
      };
    }
    case SET_ENABLE_NOTIFICATION: {
      return {
        ...state,
        isEnableNotification: action.payload,
      };
    }
    default:
      return state;
  }
};

export default common;
