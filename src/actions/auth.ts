import {
  AUTH_REQUEST,
  AUTH_SUCCESS,
  AUTH_SET_TOKEN,
  AUTH_FAIL,
  AUTH_START_LOGOUT,
  AUTH_LOGOUT,
  RESET_PASSWORD,
  AUTH_SET_USER,
  SUCCESS_RESET_PASSWORD,
  AUTH_GET_INFO,
  AUTH_UPDATE_INFO,
} from '../constants';

import { ActionProps } from '../types';

export const authRequest = (payload): ActionProps => {
  return {
    type: AUTH_REQUEST,
    payload,
  };
};

export const authSuccess = (token: string): ActionProps<string> => {
  return {
    type: AUTH_SUCCESS,
    // @ts-expect-error
    token,
  };
};

export const authSetToken = (payload): ActionProps => {
  return {
    type: AUTH_SET_TOKEN,
    payload,
  };
};

export const authSetUser = (payload): ActionProps => {
  return {
    type: AUTH_SET_USER,
    payload,
  };
};

export const authFail = (): ActionProps => {
  return {
    type: AUTH_FAIL,
  };
};

export const logout = (): ActionProps => {
  return {
    type: AUTH_LOGOUT,
  };
};

export const startLogout = (): ActionProps => {
  return {
    type: AUTH_START_LOGOUT,
  };
};

export const resetPassword = (payload): ActionProps => {
  return {
    type: RESET_PASSWORD,
    payload,
  };
};

export const successResetPassword = (value:any) => {
  return {
    type: SUCCESS_RESET_PASSWORD,
    payload: value,
  };
};

export const authGetInfo = (value:any) => {
  return {
    type: AUTH_GET_INFO,
    payload: value,
  };
};

export const authUpdateInfo = (value:any) => {
  return {
    type: AUTH_UPDATE_INFO,
    payload: value,
  };
};
