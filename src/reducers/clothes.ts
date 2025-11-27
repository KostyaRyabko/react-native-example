import {
    SET_CLOTHES_INFO,
    SET_TRANSFERS_LIST,
    SET_CLOTHES_LIST,
    SET_SHELFS_LIST, UPDATE_ORDER_DATA
} from '../constants';

import {ActionProps, TransfersProps} from '../types';

const initialState = {
    transfersList: [],
    clothesList: [],
    shelfsList: null,
    curOrderInfo: null,
};

const order = (state: TransfersProps = initialState, action: ActionProps) => {
    switch (action.type) {
        case SET_TRANSFERS_LIST:
            return {
                ...state,
                transfersList: action.payload,
            };
        case SET_CLOTHES_INFO:
            return {
                ...state,
                curOrderInfo: action.payload,
            };
        case SET_CLOTHES_LIST:
            return {
                ...state,
                clothesList: action.payload,
            };
        case SET_SHELFS_LIST:
            return {
                ...state,
                shelfsList: action.payload,
            };
        case UPDATE_ORDER_DATA:
            return {
                ...state,
                curOrderInfo: {
                    ...state.curOrderInfo,
                    ...action.payload,
                },
            };
        default:
            return state;
    }
};

export default order;
