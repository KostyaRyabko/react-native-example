import {takeEvery, put, call, select} from 'redux-saga/effects';
import { login, resetPassword, getUserInfo, logout, updateUserInfo } from '../services/api/requests';
import { storeData } from '../services/localStorage';
import * as actions from '../actions/auth';
import { setLoadingVisible, setAppError } from '../actions/common';
import { successResetPassword } from '../actions/auth';
import {
  AUTH_REQUEST,
  AUTH_SET_TOKEN,
  AUTH_START_LOGOUT,
  RESET_PASSWORD,
  AUTH_GET_INFO,
  AUTH_UPDATE_INFO,
} from '../constants';
import * as NavigationService from '../services/NavigationService';
import {getToken} from "../selectors";

export function* authRequest(action: any) {
  try {
    yield put(setLoadingVisible(true));
    const response = yield call(login, action.payload);
    if (response.status === 'error') {
      yield put(setLoadingVisible(false));
      yield put(setAppError(response.messages));
    } else {
      yield put(setLoadingVisible(false));
      yield put(actions.authSetToken(response.data.app_auth_token));
      yield put(actions.authSetUser(response.data));
    }
  } catch (error) {
    yield put(setLoadingVisible(false));
    yield put(setAppError(error));
  }
}

export function* storeToken(action: any) {
  try {
    const response = yield call(storeData, 'auth_token', action.payload);
  } catch (error) {
    yield put(setAppError(error));
  }
}

export function* startLogout(action) {
  try {
    yield put(setLoadingVisible(true));
    const authToken = yield select(getToken);
    const response = yield call(logout, {params: action.payload, authToken});
    if (response.status === 'error') {
      yield put(setLoadingVisible(false));
      yield put(actions.authSetToken('false'));
      yield put(actions.authSetUser(null));
      yield put(actions.logout());
    } else {
      yield put(setLoadingVisible(false));
      yield put(actions.authSetToken('false'));
      yield put(actions.authSetUser(null));
      yield put(actions.logout());
    }
  } catch (error) {
    yield put(setAppError(error));
    yield put(setLoadingVisible(false));
    yield put(actions.authSetToken('false'));
    yield put(actions.authSetUser(null));
    yield put(actions.logout());
  }
}

export function* _resetPassword(action) {
  try {
    yield put(setLoadingVisible(true));
    const response = yield call(resetPassword, action.payload);
    if (response.status === 'error') {
      yield put(setLoadingVisible(false));
      yield put(setAppError(response.messages));
      yield put(actions.authFail());
    } else {
      yield put(setLoadingVisible(false));
      yield put(successResetPassword(true));
    }
  } catch (error) {
    yield put(setAppError(error));
  }
}

export function* _getUserInfo(action) {
  try {
    yield put(setLoadingVisible(true));
    const authToken = yield select(getToken);
    const response = yield call(getUserInfo, {params: action.payload, authToken});
    if (response.status === 'error') {
      yield put(setLoadingVisible(false));
      yield put(setAppError(response.messages));
      yield put(actions.authFail());
    } else {
      yield put(setLoadingVisible(false));
      yield put(actions.authSetUser(response.data));
    }
  } catch (error) {
    yield put(setAppError(error));
  }
}

export function* _updateUserInfo(action) {
  try {
    yield put(setLoadingVisible(true));
    const authToken = yield select(getToken);
    const response = yield call(updateUserInfo, {params: action.payload, authToken});
    if (response.status === 'error') {
      yield put(setLoadingVisible(false));
      yield put(setAppError(response.messages));
      yield put(actions.authFail());
    } else {
      yield put(setLoadingVisible(false));
      yield put(actions.authSetUser(response.data));
    }
  } catch (error) {
    yield put(setAppError(error));
  }
}

export function* watchAuthSaga() {
  yield takeEvery(AUTH_REQUEST, authRequest);
  yield takeEvery(AUTH_SET_TOKEN, storeToken);
  yield takeEvery(AUTH_START_LOGOUT, startLogout);
  yield takeEvery(RESET_PASSWORD, _resetPassword);
  yield takeEvery(AUTH_GET_INFO, _getUserInfo);
  yield takeEvery(AUTH_UPDATE_INFO, _updateUserInfo);
}
