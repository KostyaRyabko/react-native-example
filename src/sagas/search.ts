import { takeEvery, put, call, select } from 'redux-saga/effects';
import {
  searchItem,
  searchStocks,
  searchObjects,
  objectSearch,
  searchQr,
  searchQrInvent,
} from '../services/api/requests';
import { setLoadingVisible, setAppError } from '../actions/common';
import {
  setSearchResult,
  setStocks,
  setObjects,
  setScanCode,
  setCartItem,
} from '../actions/search';
import { startLogout } from '../actions/auth';
import {
  SEARCH_ITEM,
  SEARCH_OBJECTS,
  OBJECT_SEARCH,
  SEARCH_QR_CODE,
  SEARCH_STOCKS,
  SEARCH_QR_INVENT_CODE,
} from '../constants';
import { getToken } from '../selectors';
import * as NavigationService from "../services/NavigationService";

export function* _searchItem(action: any) {
  try {
    yield put(setLoadingVisible(true));
    const authToken = yield select(getToken);
    const response = yield call(searchItem, {
      params: action.payload,
      authToken,
    });
    if (response.status === 'error') {
      yield put(setSearchResult([]));
      yield put(setLoadingVisible(false));
      yield put(setAppError(response.messages));
      if (response.code === 401 || response.code === 403) {
        yield put(startLogout());
      }
    } else {
      yield put(setLoadingVisible(false));
      yield put(setSearchResult(response.data));
    }
  } catch (error) {
    yield put(setSearchResult([]));
    yield put(setLoadingVisible(false));
    yield put(setAppError(error));
  }
}

export function* _searchStocks(action: any) {
  try {
    yield put(setLoadingVisible(true));
    const authToken = yield select(getToken);
    const response = yield call(searchStocks, {
      params: action.payload,
      authToken,
    });
    if (response.status === 'error') {
      yield put(setStocks([]));
      yield put(setLoadingVisible(false));
      yield put(setAppError(response.messages));
      if (response.code === 401 || response.code === 403) {
        yield put(startLogout());
      }
    } else {
      yield put(setLoadingVisible(false));
      yield put(setStocks(response.data));
    }
  } catch (error) {
    yield put(setStocks([]));
    yield put(setLoadingVisible(false));
    yield put(setAppError(error));
  }
}

export function* _searchObjects(action: any) {
  try {
    const authToken = yield select(getToken);
    const response = yield call(searchObjects, {
      params: action.payload,
      authToken,
    });
    if (response.status === 'error') {
      yield put(setObjects([]));
      yield put(setAppError(response.messages));
      if (response.code === 401 || response.code === 403) {
        yield put(startLogout());
      }
    } else {
      yield put(setObjects(response.data));
    }
  } catch (error) {
    yield put(setObjects([]));
    yield put(setAppError(error));
  }
}

export function* _objectSearch(action: any) {
  try {
    const authToken = yield select(getToken);
    const response = yield call(objectSearch, {
      params: action.payload,
      authToken,
    });
    if (response.status === 'error') {
      yield put(setObjects([]));
      yield put(setAppError(response.messages));
      if (response.code === 401 || response.code === 403) {
        yield put(startLogout());
      }
    } else {
      yield put(setObjects(response.data));
    }
  } catch (error) {
    yield put(setObjects([]));
    yield put(setAppError(error));
  }
}

export function* _searchQrCode(action: any) {
  try {
    yield put(setLoadingVisible(true));
    const authToken = yield select(getToken);
    const response = yield call(searchQr, {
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
      yield put(setLoadingVisible(false));
      yield put(setScanCode(response.data));
      if (response?.data?.amount)
        yield put(setCartItem({ ...response.data, amount: parseInt(response.data.amount) }));
      else
        yield put(setCartItem({ ...response.data, amount: 1 }));
    }
  } catch (error) {
    yield put(setLoadingVisible(false));
    yield put(setAppError(error));
  }
}

export function* _searchQrInventCode(action: any) {
  try {
    yield put(setLoadingVisible(true));
    const authToken = yield select(getToken);
    const response = yield call(searchQrInvent, {
      params: action.payload,
      authToken,
    });

    console.log(response);

    if (response.status === 'error') {
      yield put(setLoadingVisible(false));
      yield put(setAppError(response.messages));
      if (response.code === 401 || response.code === 403) {
        yield put(startLogout());
      }
    } else {
      yield put(setLoadingVisible(false));
      yield put(setScanCode(response.data));
      if (response?.data?.amount)
        yield put(setCartItem({ ...response.data, amount: parseInt(response.data.amount) }));
      else
        yield put(setCartItem({ ...response.data, amount: 1 }));
      NavigationService.navigate('OrderItemScreenInvent', {
        type: 'invent',
      });
    }
  } catch (error) {
    yield put(setLoadingVisible(false));
    yield put(setAppError(error));
  }
}

export function* watchSearchSaga() {
  yield takeEvery(SEARCH_ITEM, _searchItem);
  yield takeEvery(SEARCH_STOCKS, _searchStocks);
  yield takeEvery(SEARCH_OBJECTS, _searchObjects);
  yield takeEvery(OBJECT_SEARCH, _objectSearch);
  yield takeEvery(SEARCH_QR_CODE, _searchQrCode);
  yield takeEvery(SEARCH_QR_INVENT_CODE, _searchQrInventCode);
}
