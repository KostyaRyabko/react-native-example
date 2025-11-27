import { takeEvery, put, call, select } from 'redux-saga/effects';
import {
    carList,
    carGarages,
    carSetPrimaryCar,
    carGetCar,
    carParkCar,
    carDriverHistory,
    carGetOrderHistory,
    carDriverList,
    carChangeDriver,
    carGetHistory,
} from '../services/api/requests';
import { setLoadingVisible, setAppError } from '../actions/common';
import { startLogout } from '../actions/auth';
import {
    setCarList,
    setGaragesList,
    setDriverHistory,
    setOrderHistory,
    setCarDriverList,
    setCarHistory,
} from '../actions/car';
import {
    GET_CAR_LIST,
    GET_GARAGES_LIST,
    PRIMARY_CAR,
    GET_CAR,
    PARK_CAR,
    DRIVER_HISTORY,
    ORDER_HISTORY,
    GET_CAR_DRIVER_LIST,
    CAR_CHANGE_DRIVER,
    CAR_GET_HISTORY,
} from '../constants';
import { getToken } from '../selectors';

export function* _getCarList(action: any) {
    try {
        yield put(setLoadingVisible(true));
        const authToken = yield select(getToken);
        const response = yield call(carList, {
            params: action.payload,
            authToken,
        });

        if (response.status === 'error') {
            yield put(setCarList([]));
            yield put(setLoadingVisible(false));
            yield put(setAppError(response.messages));
            if (response.code === 401 || response.code === 403) {
                yield put(startLogout());
            }
        } else {
            yield put(setCarList(response.data));
            yield put(setLoadingVisible(false));
        }
    } catch (error) {
        yield put(setCarList([]));
        yield put(setLoadingVisible(false));
        yield put(setAppError(error));
    }
}

export function* _getGaragesList(action: any) {
    try {
        yield put(setLoadingVisible(true));
        const authToken = yield select(getToken);
        const response = yield call(carGarages, {
            params: action.payload,
            authToken,
        });
        if (response.status === 'error') {
            yield put(setGaragesList([]));
            yield put(setLoadingVisible(false));
            yield put(setAppError(response.messages));
            if (response.code === 401 || response.code === 403) {
                yield put(startLogout());
            }
        } else {
            yield put(setGaragesList(response.data));
            yield put(setLoadingVisible(false));
        }
    } catch (error) {
        yield put(setGaragesList([]));
        yield put(setLoadingVisible(false));
        yield put(setAppError(error));
    }
}

export function* _getCarDriverList(action: any) {
    try {
        yield put(setLoadingVisible(true));
        const authToken = yield select(getToken);
        const response = yield call(carDriverList, {
            params: action.payload,
            authToken,
        });
        if (response.status === 'error') {
            yield put(setCarDriverList([]));
            yield put(setLoadingVisible(false));
            yield put(setAppError(response.messages));
            if (response.code === 401 || response.code === 403) {
                yield put(startLogout());
            }
        } else {
            yield put(setCarDriverList(response.data));
            yield put(setLoadingVisible(false));
        }
    } catch (error) {
        yield put(setCarDriverList([]));
        yield put(setLoadingVisible(false));
        yield put(setAppError(error));
    }
}

export function* _setPrimaryCar(action: any) {
    try {
        yield put(setLoadingVisible(true));
        const authToken = yield select(getToken);
        const response = yield call(carSetPrimaryCar, {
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
            yield _getCarList({});
            yield put(setLoadingVisible(false));
        }
    } catch (error) {
        yield put(setLoadingVisible(false));
        yield put(setAppError(error));
    }
}

export function* _getCar(action: any) {
    try {
        yield put(setLoadingVisible(true));
        const authToken = yield select(getToken);
        const response = yield call(carGetCar, {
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
            yield _getCarList({});
            yield put(setLoadingVisible(false));
        }
    } catch (error) {
        yield put(setLoadingVisible(false));
        yield put(setAppError(error));
    }
}

export function* _parkCar(action: any) {
    try {
        yield put(setLoadingVisible(true));
        const authToken = yield select(getToken);
        const response = yield call(carParkCar, {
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
            yield _getCarList({});
            yield put(setLoadingVisible(false));
        }
    } catch (error) {
        yield put(setLoadingVisible(false));
        yield put(setAppError(error));
    }
}

export function* _carChangeDriver(action: any) {
    try {
        yield put(setLoadingVisible(true));
        const authToken = yield select(getToken);
        const response = yield call(carChangeDriver, {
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
            yield _getCarList({});
            yield put(setLoadingVisible(false));
        }
    } catch (error) {
        yield put(setLoadingVisible(false));
        yield put(setAppError(error));
    }
}

export function* _carDriverHistory(action: any) {
    try {
        yield put(setLoadingVisible(true));
        const authToken = yield select(getToken);
        const response = yield call(carDriverHistory, {
            params: action.payload,
            authToken,
        });
        if (response.status === 'error') {
            yield put(setDriverHistory([]));
            yield put(setLoadingVisible(false));
            yield put(setAppError(response.messages));
            if (response.code === 401 || response.code === 403) {
                yield put(startLogout());
            }
        } else {
            yield put(setDriverHistory(response.data));
            yield put(setLoadingVisible(false));
        }
    } catch (error) {
        yield put(setDriverHistory([]));
        yield put(setLoadingVisible(false));
        yield put(setAppError(error));
    }
}

export function* _carGetOrderHistory(action: any) {
    try {
        yield put(setLoadingVisible(true));
        const authToken = yield select(getToken);
        const response = yield call(carGetOrderHistory, {
            params: action.payload,
            authToken,
        });
        if (response.status === 'error') {
            yield put(setOrderHistory([]));
            yield put(setLoadingVisible(false));
            yield put(setAppError(response.messages));
            if (response.code === 401 || response.code === 403) {
                yield put(startLogout());
            }
        } else {
            yield put(setOrderHistory(response.data));
            yield put(setLoadingVisible(false));
        }
    } catch (error) {
        yield put(setOrderHistory([]));
        yield put(setLoadingVisible(false));
        yield put(setAppError(error));
    }
}

export function* _carGetHistory(action: any) {
    try {
        yield put(setLoadingVisible(true));
        const authToken = yield select(getToken);
        const response = yield call(carGetHistory, {
            params: action.payload,
            authToken,
        });

        if (response.status === 'error') {
            yield put(setCarHistory([]));
            yield put(setLoadingVisible(false));
            yield put(setAppError(response.messages));
            if (response.code === 401 || response.code === 403) {
                yield put(startLogout());
            }
        } else {
            yield put(setCarHistory(response.data));
            yield put(setLoadingVisible(false));
        }
    } catch (error) {
        yield put(setCarHistory([]));
        yield put(setLoadingVisible(false));
        yield put(setAppError(error));
    }
}

export function* watchCarSaga() {
    yield takeEvery(GET_CAR_LIST, _getCarList);
    yield takeEvery(GET_GARAGES_LIST, _getGaragesList);
    yield takeEvery(GET_CAR_DRIVER_LIST, _getCarDriverList);
    yield takeEvery(PRIMARY_CAR, _setPrimaryCar);
    yield takeEvery(GET_CAR, _getCar);
    yield takeEvery(PARK_CAR, _parkCar);
    yield takeEvery(DRIVER_HISTORY, _carDriverHistory);
    yield takeEvery(ORDER_HISTORY, _carGetOrderHistory);
    yield takeEvery(CAR_CHANGE_DRIVER, _carChangeDriver);
    yield takeEvery(CAR_GET_HISTORY, _carGetHistory);
}
