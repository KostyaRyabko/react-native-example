import {
  AUTH_REQUEST,
  AUTH_SET_TOKEN,
  AUTH_FAIL,
  AUTH_LOGOUT,
  AUTH_SET_USER,
  SUCCESS_RESET_PASSWORD,
} from '../constants';

import { ActionProps, AuthProps } from '../types';

const initialState = {
  token: null,
  loading: false,
  user: null,
  success: null
};

const auth = (state: AuthProps = initialState, action: ActionProps<any>) => {
  switch (action.type) {
    case AUTH_REQUEST:
      return {
        ...state,
        ...{ loading: true },
      };
    case AUTH_SET_TOKEN:
      return {
        ...state,
        token: action.payload,
      };
    case AUTH_SET_USER:
      return {
        ...state,
        user: action.payload,
      };
    case AUTH_FAIL:
      return {
        ...state,
        loading: false,
      };
      case SUCCESS_RESET_PASSWORD:
      return {
        ...state,
        success: action.payload,
      };
    case AUTH_LOGOUT:
      return {
        ...state,
        token: initialState.token,
      };
    default:
      return state;
  }
};

export default auth;
