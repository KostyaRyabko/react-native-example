import { takeEvery, put, call, select } from 'redux-saga/effects';
import {
  sellerList,
  sellerApprove,
  sellerCancel,
  searchItem,
  sellerSaveOrder,
  sellerUpdateItems,
  getSellerCustomers,
  getContacts,
} from '../services/api/requests';
import { setLoadingVisible, setAppError } from '../actions/common';
import { updateOrderData } from '../actions/order';
import { startLogout } from '../actions/auth';
import {
  setSellerList,
  setSellerSearchOrderItem,
  setSellerCustomers,
  getSellerList,
  setSellerContacts
} from '../actions/seller';
import {
  GET_CONTACTS,
  GET_SELLER_CUSTOMERS,
  GET_SELLER_LIST,
  GET_SELLER_ORDER_SEARCH_ITEMS, SAVE_ORDER,
  SELLER_APPROVE,
  SELLER_CANCEL,
  SELLER_SAVE_ORDER,
  SELLER_UPDATE_ORDER_ITEMS,
} from '../constants';
import { getToken } from '../selectors';
import * as NavigationService from '../services/NavigationService';

export function* _getSellerList(action: any) {
  try {
    if (!action.payload || action.payload.loading) {
      yield put(setLoadingVisible(true));
    }
    const authToken = yield select(getToken);
    const response = yield call(sellerList, {
      params: action.payload,
      authToken,
    });
    if (response.status === 'error') {
      yield put(setSellerList([]));
      if (!action.payload || action.payload.loading) {
        yield put(setLoadingVisible(false));
      }
      yield put(setAppError(response.messages));
      if (response.code === 401 || response.code === 403) {
        yield put(startLogout());
      }
    } else {
      yield put(setSellerList(response.data.orders));
    }
  } catch (error) {
    yield put(setSellerList([]));
    if (!action.payload || action.payload.loading) {
      yield put(setLoadingVisible(false));
    }
    yield put(setAppError(error));
  }
}

export function* _sellerApprove(action: any) {
  try {
    yield put(setLoadingVisible(true));
    const authToken = yield select(getToken);
    const response = yield call(sellerUpdateItems, {
      params: action.payload,
      authToken,
    });

    if (response.status === 'error') {
      if (response.code === 500) {
        yield put(setLoadingVisible(false));
        yield put(setAppError('Över det maximala beloppet'));
      } else {
        yield put(setLoadingVisible(false));
        yield put(setAppError(response.messages));
      }

      if (response.code === 401 || response.code === 403) {
        yield put(startLogout());
      }
    } else {
      const response = yield call(sellerApprove, {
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
        console.log(response.data.order, '_sellerApprove');
        yield put(setLoadingVisible(false));
        yield put(updateOrderData(response.data.order));
      }
    }
  } catch (error) {
    yield put(setLoadingVisible(false));
    yield put(setAppError(error));
  }
}

export function* _sellerCancel(action: any) {
  try {
    yield put(setLoadingVisible(true));
    const authToken = yield select(getToken);
    const response = yield call(sellerCancel, {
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
      yield put(updateOrderData(response.data.order));
    }
  } catch (error) {
    yield put(setLoadingVisible(false));
    yield put(setAppError(error));
  }
}

export function* _getOrderSearchItems(action: any) {
  try {
    yield put(setLoadingVisible(true));
    const authToken = yield select(getToken);
    const response = yield call(searchItem, {
      params: action.payload,
      authToken,
    });
    if (response.status === 'error') {
      yield put(setSellerSearchOrderItem([]));
      yield put(setLoadingVisible(false));
      yield put(setAppError(response.messages));
      if (response.code === 401 || response.code === 403) {
        yield put(startLogout());
      }
    } else {
      yield put(setSellerSearchOrderItem(response.data));
      yield put(setLoadingVisible(false));
    }
  } catch (error) {
    yield put(setSellerSearchOrderItem([]));
    yield put(setLoadingVisible(false));
    yield put(setAppError(error));
  }
}

export function* _sellerUpdateOrderItems(action: any) {
  try {
    yield put(setLoadingVisible(true));
    const authToken = yield select(getToken);

    const response = yield call(sellerUpdateItems, {
      params: action.payload,
      authToken,
    });

    if (response.status === 'error') {
      if (response.code === 500) {
        yield put(setLoadingVisible(false));
        yield put(setAppError('Över det maximala beloppet'));
      } else {
        yield put(setLoadingVisible(false));
        yield put(setAppError(response.messages));
      }

      if (response.code === 401 || response.code === 403) {
        yield put(startLogout());
      }
    } else {
      yield put(setLoadingVisible(false));
    }
  } catch (error) {
    yield put(setLoadingVisible(false));
    yield put(setAppError(error));
  }
}

export function* _sellerSaveOrder(action: any) {
  try {
    yield put(setLoadingVisible(true));
    const authToken = yield select(getToken);
    const response = yield call(sellerSaveOrder, {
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
      yield put(updateOrderData(response.data.order));
      NavigationService.navigate('SellerOrderItemScreen', {
        order: {
          items: {
            loan: [],
            material: [],
            tooltype: [],
          },
          ...response.data.order,
        },
      });
    }
  } catch (error) {
    yield put(setLoadingVisible(false));
    yield put(setAppError(error));
  }
}

export function* _saveOrder(action: any) {
  try {
    yield put(setLoadingVisible(true));
    const authToken = yield select(getToken);
    const response = yield call(sellerSaveOrder, {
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
      yield put(updateOrderData(response.data.order));
    }
  } catch (error) {
    yield put(setLoadingVisible(false));
    yield put(setAppError(error));
  }
}

export function* _getSellerCustomers(action: any) {
  try {
    const authToken = yield select(getToken);
    const response = yield call(getSellerCustomers, {
      params: action.payload,
      authToken,
    });
    if (response.status === 'error') {
      yield put(setSellerCustomers([]));
      yield put(setAppError(response.messages));
      if (response.code === 401 || response.code === 403) {
        yield put(startLogout());
      }
    } else {
      yield put(setSellerCustomers(response.data));
    }
  } catch (error) {
    yield put(setSellerCustomers([]));
    yield put(setAppError(error));
  }
}

export function* _getContacts(action: any) {
  try {
    const authToken = yield select(getToken);
    const response = yield call(getContacts, {
      params: action.payload,
      authToken,
    });
    if (response.status === 'error') {
      yield put(setSellerContacts([]));
      yield put(setAppError(response.messages));
      if (response.code === 401 || response.code === 403) {
        yield put(startLogout());
      }
    } else {
      yield put(setSellerContacts(response.data));
    }
  } catch (error) {
    yield put(setSellerContacts([]));
    yield put(setAppError(error));
  }
}

export function* watchSellerSaga() {
  yield takeEvery(GET_SELLER_LIST, _getSellerList);
  yield takeEvery(SELLER_APPROVE, _sellerApprove);
  yield takeEvery(SELLER_CANCEL, _sellerCancel);
  yield takeEvery(GET_SELLER_ORDER_SEARCH_ITEMS, _getOrderSearchItems);
  yield takeEvery(SELLER_UPDATE_ORDER_ITEMS, _sellerUpdateOrderItems);
  yield takeEvery(SELLER_SAVE_ORDER, _sellerSaveOrder);
  yield takeEvery(GET_SELLER_CUSTOMERS, _getSellerCustomers);
  yield takeEvery(GET_CONTACTS, _getContacts);
  yield takeEvery(SAVE_ORDER, _saveOrder);
}
