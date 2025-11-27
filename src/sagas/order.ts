import { takeEvery, put, call, select } from 'redux-saga/effects';
import {
  getOrderList,
  getOrderInfo,
  confirmOrder,
  reopenOrder,
  getOrdersDelivered,
  getHistoryOrder,
  getShippingList,
} from '../services/api/requests';
import { setLoadingVisible, setAppError } from '../actions/common';
import {
  setOrderList,
  setOrderInfo,
  getOrderList as getOrderListAction,
  updateReopenedOrder,
  setOrdersDelivered,
  setHistoryOrder, setShippingList,
} from '../actions/order';
import { startLogout } from '../actions/auth';
import {
  CONFIRM_ORDER,
  GET_ORDER_INFO,
  GET_ORDER_LIST,
  REOPEN_ORDER,
  GET_ORDERS_DELIVERED,
  GET_HISTORY_ORDER,
  GET_SHIPPING_LIST,
} from '../constants';
import { getToken } from '../selectors';
import * as NavigationService from '../services/NavigationService';

export function* _getOrderList(action: any) {
  try {
    if (!action.payload || action.payload.loading) {
      yield put(setLoadingVisible(true));
    }
    const authToken = yield select(getToken);
    const response = yield call(getOrderList, {
      params: action.payload,
      authToken,
    });

    if (response.status === 'error') {
      yield put(setOrderList([]));
      yield put(setLoadingVisible(false));
      yield put(setAppError(response.messages));
      if (response.code === 401 || response.code === 403) {
        yield put(startLogout());
      }
    } else {
      yield put(setOrderList(response.data));
      yield put(setLoadingVisible(false));
    }
  } catch (error) {
    yield put(setOrderList([]));
    yield put(setLoadingVisible(false));
    yield put(setAppError(error));
  }
}

export function* _getShippingList(action: any) {
  try {
    yield put(setLoadingVisible(true));
    const authToken = yield select(getToken);
    const response = yield call(getShippingList, {
      params: action.payload,
      authToken,
    });

    if (response.status === 'error') {
      yield put(setShippingList([]));
      yield put(setLoadingVisible(false));
      yield put(setAppError(response.messages));
      if (response.code === 401 || response.code === 403) {
        yield put(startLogout());
      }
    } else {
      yield put(setShippingList(response.data));
      yield put(setLoadingVisible(false));
    }
  } catch (error) {
    yield put(setShippingList([]));
    yield put(setLoadingVisible(false));
    yield put(setAppError(error));
  }
}

export function* _getHistoryOrder(action: any) {
  try {
    yield put(setLoadingVisible(true));
    const authToken = yield select(getToken);
    const response = yield call(getHistoryOrder, {
      params: action.payload,
      authToken,
    });

    if (response.status === 'error') {
      yield put(setHistoryOrder([]));
      yield put(setLoadingVisible(false));
      yield put(setAppError(response.messages));
      if (response.code === 401 || response.code === 403) {
        yield put(startLogout());
      }
    } else {
      yield put(setHistoryOrder(response.data));
      yield put(setLoadingVisible(false));
    }
  } catch (error) {
    yield put(setHistoryOrder([]));
    yield put(setLoadingVisible(false));
    yield put(setAppError(error));
  }
}

export function* _getOrderInfo(action: any) {
  try {
    yield put(setLoadingVisible(true));
    const authToken = yield select(getToken);
    const response = yield call(getOrderInfo, {
      params: action.payload,
      authToken,
    });
    if (response.status === 'error') {
      yield put(setOrderInfo(null));
      yield put(setLoadingVisible(false));
      yield put(setAppError(response.messages));
      if (response.code === 401 || response.code === 403) {
        yield put(startLogout());
      }
    } else {
      yield put(setLoadingVisible(false));
      yield put(setOrderInfo(response.data));
    }
  } catch (error) {
    yield put(setOrderInfo(null));
    yield put(setLoadingVisible(false));
    yield put(setAppError(error));
  }
}

export function* _confirmOrder(action: any) {
  try {
    yield put(setLoadingVisible(true));
    const authToken = yield select(getToken);
    const response = yield call(confirmOrder, {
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
      yield put(getOrderListAction());
      yield put(setOrderInfo(response.data));
      NavigationService.navigate('OrderListScreen');
    }
  } catch (error) {
    yield put(setLoadingVisible(false));
    yield put(setAppError(error));
  }
}

export function* _reopenOrder(action: any) {
  try {
    yield put(setLoadingVisible(true));

    const authToken = yield select(getToken);


    const response = yield call(reopenOrder, {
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
      // yield put(setLoadingVisible(false));
      yield _getOrderInfo(action);
      yield put(updateReopenedOrder(response.data));
    }
  } catch (error) {
    yield put(setLoadingVisible(false));
    yield put(setAppError(error));
  }
}

export function* _getOrdersDelivered(action: any) {
  try {
    yield put(setLoadingVisible(true));
    const authToken = yield select(getToken);
    const response = yield call(getOrdersDelivered, {
      params: action.payload,
      authToken,
    });

    if (response.status === 'error') {
      yield put(setOrdersDelivered([]));
      yield put(setLoadingVisible(false));
      yield put(setAppError(response.messages));
      if (response.code === 401 || response.code === 403) {
        yield put(startLogout());
      }
    } else {
      const { orders } = response.data;

      yield put(setOrdersDelivered(orders));
      yield put(setLoadingVisible(false));
    }
  } catch (error) {
    yield put(setLoadingVisible(false));
    yield put(setAppError(error));
  }
}

export function* watchOrderSaga() {
  yield takeEvery(GET_ORDER_LIST, _getOrderList);
  yield takeEvery(GET_ORDER_INFO, _getOrderInfo);
  yield takeEvery(GET_ORDERS_DELIVERED, _getOrdersDelivered);
  yield takeEvery(CONFIRM_ORDER, _confirmOrder);
  yield takeEvery(REOPEN_ORDER, _reopenOrder);
  yield takeEvery(GET_HISTORY_ORDER, _getHistoryOrder);
  yield takeEvery(GET_SHIPPING_LIST, _getShippingList);
}
