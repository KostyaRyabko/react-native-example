import { takeEvery, put, call, select } from 'redux-saga/effects';
import {
  getDriverList,
  driverUpdateBase,
  driverPick,
  driverUnpick,
  driverDeliver,
  driverDeliver2v,
  driverUpdateInvent,
  driverCancel,
  driverDelivered,
  changeDeliveryDate,
  driverOrders,
  returnToReady,
  driverResort,
  deliverReceivedByStock,
  deliverReceivedByPersonal,
} from '../services/api/requests';
import { setLoadingVisible, setAppError, setLoadingResort } from '../actions/common';
import { startLogout } from '../actions/auth';
import {
  setDriverList,
  setBase,
  setBaseModalVisible,
  setOrderPickedModalVisible,
  setDriverOrders,
} from '../actions/driver';
import {
  DRIVER_DELIVER,
  DRIVER_PICK,
  DRIVER_PICK_RETURN,
  DRIVER_UNPICK,
  DRIVER_UPDATE_BASE,
  GET_DRIVER_LIST,
  UPDATE_INVENT_ITEM,
  DRIVER_CANCEL,
  DELIVER_RECEIVED_BY_STOCK,
  DELIVER_RECEIVED_BY_PERSONAL,
  GET_DRIVER_DELIVERED,
  CHANGE_DELIVERY_DATE,
  GET_DRIVER_ORDERS,
  DRIVER_DELIVER2V,
  RETURN_TO_READY,
  DRIVER_RESORT,
} from '../constants';
import { getToken } from '../selectors';
import * as NavigationService from '../services/NavigationService';
import { clearQrCart } from '../actions/search';
import { setDriverDelivered } from "../actions/driver";
import {getOrderList as getOrderListAction} from "../actions/order";

export function* _getDriverList(action: any) {
  try {
    if (!action.payload || action.payload.loading) {
      yield put(setLoadingVisible(true));
    }
    const authToken = yield select(getToken);
    const response = yield call(getDriverList, {
      params: action.payload,
      authToken,
    });
    if (response.status === 'error') {
      yield put(setDriverList([]));
      yield put(setLoadingVisible(false));
      yield put(setAppError(response.messages));
      if (response.code === 401 || response.code === 403) {
        yield put(startLogout());
      }
    } else {
      yield put(setDriverList(response.data.orders));
      yield put(setBase(response.data.base));
      yield put(setLoadingVisible(false));
    }
  } catch (error) {
    yield put(setDriverList([]));
    yield put(setLoadingVisible(false));
    yield put(setAppError(error));
  }
}

export function* _updateBase(action: any) {
  try {
    yield put(setLoadingVisible(true));
    const authToken = yield select(getToken);
    const response = yield call(driverUpdateBase, {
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
      yield put(setBaseModalVisible(false));
      yield put(setBase(response.data.base));
    }
  } catch (error) {
    yield put(setLoadingVisible(false));
    yield put(setAppError(error));
  }
}

export function* _pick(action: any) {
  try {
    yield put(setLoadingVisible(true));
    const authToken = yield select(getToken);
    const response = yield call(driverPick, {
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
      yield put(setOrderPickedModalVisible(true));
    }
  } catch (error) {
    yield put(setLoadingVisible(false));
    yield put(setAppError(error));
  }
}

export function* _pickReturn(action: any) {
  try {
    yield put(setLoadingVisible(true));
    const authToken = yield select(getToken);
    const response = yield call(driverPick, {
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
      NavigationService.navigate('DriverScreen');
    }
  } catch (error) {
    yield put(setLoadingVisible(false));
    yield put(setAppError(error));
  }
}

export function* _unpick(action: any) {
  try {
    yield put(setLoadingVisible(true));
    const authToken = yield select(getToken);
    const response = yield call(driverUnpick, {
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
      NavigationService.navigate('DriverScreen');
    }
  } catch (error) {
    yield put(setLoadingVisible(false));
    yield put(setAppError(error));
  }
}

export function* _deliver(action: any) {
  try {
    yield put(setLoadingVisible(true));
    const authToken = yield select(getToken);
    const response = yield call(driverDeliver, {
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
      NavigationService.navigate('DriverScreen');
    }
  } catch (error) {
    yield put(setLoadingVisible(false));
    yield put(setAppError(error));
  }
}

export function* _deliver2v(action: any) {
  try {
    yield put(setLoadingVisible(true));
    const authToken = yield select(getToken);
    const response = yield call(driverDeliver2v, {
      params: action.payload,
      authToken,
    });
    if (response.code === 401 || response.code === 403) {
      yield put(startLogout());
    }
    yield put(setLoadingVisible(false));
    NavigationService.navigate('DriverScreen');
  } catch (error) {
    yield put(setLoadingVisible(false));
    yield put(setAppError(error));
  }
}

export function* _updateInvent(action: any) {
  console.log(action.payload);
  try {
    yield put(setLoadingVisible(true));
    const authToken = yield select(getToken);
    const response = yield call(driverUpdateInvent, {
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
      yield put(clearQrCart());
      yield put(setLoadingVisible(false));
      NavigationService.navigate('SearchItemScreen');
    }
  } catch (error) {
    yield put(setLoadingVisible(false));
    yield put(setAppError(error));
  }
}

export function* _driverCancel(action: any) {
  try {
    yield put(setLoadingVisible(true));
    const authToken = yield select(getToken);
    const response = yield call(driverCancel, {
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
      NavigationService.navigate('DriverScreen');
    }
  } catch (error) {
    yield put(setLoadingVisible(false));
    yield put(setAppError(error));
  }
}

export function* _deliverReceivedByStock(action: any) {
  try {
    yield put(setLoadingVisible(true));
    const authToken = yield select(getToken);
    const response = yield call(deliverReceivedByStock, {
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
      NavigationService.navigate('DriverScreen');
    }
  } catch (error) {
    yield put(setLoadingVisible(false));
    yield put(setAppError(error));
  }
}

export function* _deliverReceivedByPersonal(action: any) {
  try {
    yield put(setLoadingVisible(true));
    const authToken = yield select(getToken);
    const response = yield call(deliverReceivedByPersonal, {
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
      yield put(setLoadingVisible(false));
      NavigationService.navigate('OrderListScreen');
    }
  } catch (error) {
    yield put(setLoadingVisible(false));
    yield put(setAppError(error));
  }
}

export function* _getDriverDelivered(action: any) {
  try {
    if (!action.payload || action.payload.loading) {
      yield put(setLoadingVisible(true));
    }
    const authToken = yield select(getToken);
    const response = yield call(driverDelivered, {
      params: action.payload,
      authToken,
    });

    if (response.status === 'error') {
      yield put(setDriverDelivered([]));
      yield put(setLoadingVisible(false));
      yield put(setAppError(response.messages));
      if (response.code === 401 || response.code === 403) {
        yield put(startLogout());
      }
    } else {
      const { orders } = response.data;

      yield put(setDriverDelivered(orders));
      yield put(setLoadingVisible(false));
    }
  } catch (error) {
    yield put(setLoadingVisible(false));
    yield put(setAppError(error));
  }
}

export function* _changeDeliveryDate(action: any) {
  try {
    yield put(setLoadingVisible(true));
    const authToken = yield select(getToken);
    const response = yield call(changeDeliveryDate, {
      params: action.payload,
      authToken,
    });

    if (response.status === 'error') {
      yield put(setAppError(response.messages));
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

export function* _getDriverOrders(action: any) {
  try {
    yield put(setLoadingVisible(true));
    const authToken = yield select(getToken);
    const response = yield call(driverOrders, {
      params: action.payload,
      authToken,
    });

    if (response.status === 'error') {
      yield put(setDriverOrders([]));
      yield put(setLoadingVisible(false));
      yield put(setAppError(response.messages));
      if (response.code === 401 || response.code === 403) {
        yield put(startLogout());
      }
    } else {
      yield put(setDriverOrders(response.data));
      yield put(setLoadingVisible(false));
    }
  } catch (error) {
    yield put(setDriverOrders([]));
    yield put(setLoadingVisible(false));
    yield put(setAppError(error));
  }
}

export function* _returnToReady(action: any) {
  try {
    yield put(setLoadingVisible(true));
    const authToken = yield select(getToken);
    const response = yield call(returnToReady, {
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
      NavigationService.navigate('DriverScreen');
    }
  } catch (error) {
    yield put(setLoadingVisible(false));
    yield put(setAppError(error));
  }
}

export function* _driverResort(action: any) {
  try {
    yield put(setLoadingResort(true));
    const authToken = yield select(getToken);
    const response = yield call(driverResort, {
      params: action.payload,
      authToken,
    });
    if (response.status === 'error') {
      yield put(setLoadingResort(false));
      yield put(setAppError(response.messages));
      if (response.code === 401 || response.code === 403) {
        yield put(startLogout());
      }
    } else {
      yield put(setLoadingResort(false));
    }
  } catch (error) {
    yield put(setLoadingResort(false));
    yield put(setAppError(error));
  }
}

export function* watchDriverSaga() {
  yield takeEvery(DRIVER_PICK, _pick);
  yield takeEvery(DRIVER_PICK_RETURN, _pickReturn);
  yield takeEvery(DRIVER_UNPICK, _unpick);
  yield takeEvery(DRIVER_DELIVER, _deliver);
  yield takeEvery(DRIVER_DELIVER2V, _deliver2v);
  yield takeEvery(DRIVER_UPDATE_BASE, _updateBase);
  yield takeEvery(GET_DRIVER_LIST, _getDriverList);
  yield takeEvery(UPDATE_INVENT_ITEM, _updateInvent);
  yield takeEvery(DRIVER_CANCEL, _driverCancel);
  yield takeEvery(DELIVER_RECEIVED_BY_STOCK, _deliverReceivedByStock);
  yield takeEvery(DELIVER_RECEIVED_BY_PERSONAL, _deliverReceivedByPersonal);
  yield takeEvery(GET_DRIVER_DELIVERED, _getDriverDelivered);
  yield takeEvery(CHANGE_DELIVERY_DATE, _changeDeliveryDate);
  yield takeEvery(GET_DRIVER_ORDERS, _getDriverOrders);
  yield takeEvery(RETURN_TO_READY, _returnToReady);
  yield takeEvery(DRIVER_RESORT, _driverResort);
}
