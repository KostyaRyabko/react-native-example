import {takeEvery, put, call, select} from 'redux-saga/effects';
import {
    confirmOrder,
    confirmOrderClothes,
    getClothesList,
    getShelfs,
    getTransfersList,
    getTransfersOrder,
    moveClothOrderToReady,
    returnToPicking,
    saveClothOrder,
    confirmToPicking
} from '../services/api/requests';
import {setLoadingVisible, setAppError} from '../actions/common';
import {
    setClothesInfo,
    setTransfersList,
    getTransfersList as getTransfersListAction,
    getClothesList as getClothesListAction,
    setClothesList,
    setShelfsList
} from '../actions/clothes';
import {startLogout} from '../actions/auth';
import {
    CONFIRM_CLOTHES,
    CONFIRM_TO_PICKING,
    CONFIRM_TRANSFER,
    GET_CLOTHES_LIST,
    GET_SHELFS_LIST,
    GET_TRANSFERS_INFO,
    GET_TRANSFERS_LIST,
    MOVE_CLOTH_ORDER_TO_READY,
    RETURN_TO_PICKING,
    SAVE_CLOTH_ORDER,
} from '../constants';
import {getToken} from '../selectors';
import * as NavigationService from '../services/NavigationService';

export function* _getClothesList(action: any) {
    try {
        if (!action.payload || action.payload.loading) {
            yield put(setLoadingVisible(true));
        }
        const authToken = yield select(getToken);
        const response = yield call(getClothesList, {
            params: action.payload,
            authToken,
        });

        if (response.status === 'error') {
            yield put(setClothesList([]));
            yield put(setLoadingVisible(false));
            yield put(setAppError(response.messages));
            if (response.code === 401 || response.code === 403) {
                yield put(startLogout());
            }
        } else {
            yield put(setClothesList(response.data));
            yield put(setLoadingVisible(false));
        }
    } catch (error) {
        yield put(setClothesList([]));
        yield put(setLoadingVisible(false));
        yield put(setAppError(error));
    }
}

export function* _getTransfersList(action: any) {
    try {
        if (!action.payload || action.payload.loading) {
            yield put(setLoadingVisible(true));
        }
        const authToken = yield select(getToken);
        const response = yield call(getTransfersList, {
            params: action.payload,
            authToken,
        });

        if (response.status === 'error') {
            yield put(setTransfersList([]));
            yield put(setLoadingVisible(false));
            yield put(setAppError(response.messages));
            if (response.code === 401 || response.code === 403) {
                yield put(startLogout());
            }
        } else {
            yield put(setTransfersList(response.data));
            yield put(setLoadingVisible(false));
        }
    } catch (error) {
        yield put(setTransfersList([]));
        yield put(setLoadingVisible(false));
        yield put(setAppError(error));
    }
}

export function* _getShelfs(action: any) {
    try {
        yield put(setLoadingVisible(true));
        const authToken = yield select(getToken);
        const response = yield call(getShelfs, {
            params: action.payload,
            authToken,
        });

        if (response.status === 'error') {
            yield put(setShelfsList([]));
            yield put(setLoadingVisible(false));
            yield put(setAppError(response.messages));
            if (response.code === 401 || response.code === 403) {
                yield put(startLogout());
            }
        } else {
            yield put(setShelfsList(response.data));
            yield put(setLoadingVisible(false));
        }
    } catch (error) {
        yield put(setShelfsList([]));
        yield put(setLoadingVisible(false));
        yield put(setAppError(error));
    }
}

export function* _getTransfersInfo(action: any) {
    try {
        yield put(setLoadingVisible(true));
        const authToken = yield select(getToken);
        const response = yield call(getTransfersOrder, {
            params: action.payload,
            authToken,
        });

        if (response.status === 'error') {
            yield put(setClothesInfo(null));
            yield put(setLoadingVisible(false));
            yield put(setAppError(response.messages));
            if (response.code === 401 || response.code === 403) {
                yield put(startLogout());
            }
        } else {
            yield put(setClothesInfo(response.data));
            yield put(setLoadingVisible(false));
        }
    } catch (error) {
        yield put(setClothesInfo(null));
        yield put(setLoadingVisible(false));
        yield put(setAppError(error));
    }
}

export function* _confirmTransfer(action: any) {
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
            yield put(getTransfersListAction());
            yield put(setClothesInfo(response.data));
            NavigationService.navigate('ClotheListScreen');
        }
    } catch (error) {
        yield put(setLoadingVisible(false));
        yield put(setAppError(error));
    }
}

export function* _confirmClothes(action: any) {
    try {
        yield put(setLoadingVisible(true));
        const authToken = yield select(getToken);
        const response = yield call(confirmOrderClothes, {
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
            yield put(getClothesListAction());
            yield put(setClothesInfo(response.data));
            NavigationService.navigate('ClotheListScreen');
        }
    } catch (error) {
        yield put(setLoadingVisible(false));
        yield put(setAppError(error));
    }
}

export function* _confirmToPicking(action: any) {
    try {
        yield put(setLoadingVisible(true));
        const authToken = yield select(getToken);
        const response = yield call(confirmToPicking, {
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
            yield put(getClothesListAction());
            yield put(setClothesInfo(response.data));
            NavigationService.navigate('ClotheListScreen');
        }
    } catch (error) {
        yield put(setLoadingVisible(false));
        yield put(setAppError(error));
    }
}

export function* _saveClothOrder(action: any) {
    try {
        yield put(setLoadingVisible(true));
        const authToken = yield select(getToken);
        const response = yield call(saveClothOrder, {
            params: action.payload.data,
            authToken,
        });

        if (response.status === 'error') {
            yield put(setLoadingVisible(false));
            yield put(setAppError(response.messages));

            if (response.code === 401 || response.code === 403) {
                yield put(startLogout());
            }
        } else {
            const formData = new FormData();
            formData.append('id', action.payload.id);
            yield call(_getTransfersInfo, { payload: formData });
            yield put(setLoadingVisible(false));
        }
    } catch (error) {
        yield put(setLoadingVisible(false));
        yield put(setAppError(error));
    }
}

export function* _moveClothOrderToReady(action: any) {
    try {
        yield put(setLoadingVisible(true));
        const authToken = yield select(getToken);
        const response = yield call(moveClothOrderToReady, {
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
            yield put(getClothesListAction());
            yield put(setClothesInfo(response.data));
            NavigationService.navigate('ClotheListScreen');
        }
    } catch (error) {
        yield put(setLoadingVisible(false));
        yield put(setAppError(error));
    }
}

export function* _returnToPicking(action: any) {
    try {
        yield put(setLoadingVisible(true));
        const authToken = yield select(getToken);
        const response = yield call(returnToPicking, {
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
            yield put(getClothesListAction());
            yield put(setClothesInfo(response.data));
            NavigationService.navigate('ClotheListScreen');
        }
    } catch (error) {
        yield put(setLoadingVisible(false));
        yield put(setAppError(error));
    }
}

export function* watchClothesSaga() {
    yield takeEvery(GET_TRANSFERS_LIST, _getTransfersList);
    yield takeEvery(GET_CLOTHES_LIST, _getClothesList);
    yield takeEvery(GET_TRANSFERS_INFO, _getTransfersInfo);
    yield takeEvery(CONFIRM_TRANSFER, _confirmTransfer);
    yield takeEvery(CONFIRM_CLOTHES, _confirmClothes);
    yield takeEvery(CONFIRM_TO_PICKING, _confirmToPicking);
    yield takeEvery(MOVE_CLOTH_ORDER_TO_READY, _moveClothOrderToReady);
    yield takeEvery(RETURN_TO_PICKING, _returnToPicking);
    yield takeEvery(GET_SHELFS_LIST, _getShelfs);
    yield takeEvery(SAVE_CLOTH_ORDER, _saveClothOrder);
}
