import { takeEvery, put, call, select } from 'redux-saga/effects';
import { itemAction, setBarcode } from '../services/api/requests';
import {
  setLoadingVisible,
  setAppError,
  setActionConfirmationVisible,
  setScannedData,
  setScanCodeData,
  setScanCodeVisible,
} from '../actions/common';
import { startLogout } from '../actions/auth';
import { setSearchResult, clearQrCart } from '../actions/search';

import { ITEM_ACTION, SET_BAR_CODE } from '../constants';
import { getToken, getSearchResult } from '../selectors';

export function* _itemAction(action: any) {
  try {
    yield put(setLoadingVisible(true));
    const authToken = yield select(getToken);
    const response = yield call(itemAction, {
      params: action.payload,
      authToken,
    });

    if (response.status === 'error') {
      yield put(setLoadingVisible(false));
      yield put(setAppError(response.messages));
      if (response.code === 401 || response.code === 403) {
        yield put(startLogout());
      }
    } else {
      yield put(setActionConfirmationVisible(true));
      yield put(setLoadingVisible(false));
      let _searchResult = yield select(getSearchResult);

      _searchResult = _searchResult.map((_item) => {
        if (_item.id === response.data.id) {
          _item = response.data;
        }
        return _item;
      });
      yield put(setSearchResult(_searchResult));
      yield put(clearQrCart());
    }
  } catch (error) {
    console.log('error at sagas/action');
    yield put(setLoadingVisible(false));
    yield put(setAppError(error));
  }
}

export function* _setBarCode(action: any) {
  try {
    yield put(setLoadingVisible(true));
    const authToken = yield select(getToken);
    const response = yield call(setBarcode, {
      params: action.payload,
      authToken,
    });
    if (response.status === 'error') {
      yield put(setLoadingVisible(false));
      yield put(setAppError(response.messages));
      if (response.code === 401 || response.code === 403) {
        yield put(startLogout());
      }
    } else {
      let _searchResult = yield select(getSearchResult);
      _searchResult = _searchResult.map((_item) => {
        if (_item.id === response.data.id) {
          _item = response.data;
        }
        return _item;
      });
      yield put(setSearchResult(_searchResult));
      yield put(setLoadingVisible(false));
      yield put(setScannedData(null));
      yield put(setScanCodeData(null));
      yield put(setScanCodeVisible(false));
      yield put(setActionConfirmationVisible(true));
    }
  } catch (error) {
    yield put(setLoadingVisible(false));
    yield put(setAppError(error));
  }
}

export function* watchActionSaga() {
  yield takeEvery(ITEM_ACTION, _itemAction);
  yield takeEvery(SET_BAR_CODE, _setBarCode);
}
