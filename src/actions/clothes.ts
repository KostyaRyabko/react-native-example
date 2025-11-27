import {
    CONFIRM_CLOTHES,
    CONFIRM_TO_PICKING,
    CONFIRM_ORDER,
    CONFIRM_TRANSFER,
    GET_CLOTHES_LIST,
    GET_TRANSFERS_INFO,
    GET_TRANSFERS_LIST,
    SET_CLOTHES_LIST,
    SET_CLOTHES_INFO,
    SET_TRANSFERS_LIST,
    MOVE_CLOTH_ORDER_TO_READY,
    RETURN_TO_PICKING,
    GET_SHELFS_LIST,
    SET_SHELFS_LIST,
    SAVE_CLOTH_ORDER,
} from '../constants';

export const getTransfersList = (payload: any) => {
    return {
        type: GET_TRANSFERS_LIST,
        payload,
    };
};
export const setTransfersList = (payload: any) => {
    return {
        type: SET_TRANSFERS_LIST,
        payload,
    };
};
export const getClothesList = (payload: any) => {
    return {
        type: GET_CLOTHES_LIST,
        payload,
    };
};
export const setClothesList = (payload: any) => {
    return {
        type: SET_CLOTHES_LIST,
        payload,
    };
};
export const getTransfersInfo = (payload: any) => {
    return {
        type: GET_TRANSFERS_INFO,
        payload,
    };
};

export const setClothesInfo = (payload: any) => {
    return {
        type: SET_CLOTHES_INFO,
        payload,
    };
};
export const confirmTransfer = (payload: any) => {
    return {
        type: CONFIRM_TRANSFER,
        payload,
    };
};
export const confirmClothes = (payload: any) => {
    return {
        type: CONFIRM_CLOTHES,
        payload,
    };
};
export const confirmToPicking = (payload: any) => {
    return {
        type: CONFIRM_TO_PICKING,
        payload,
    };
};
export const moveClothOrderToReady = (payload: any) => {
    return {
        type: MOVE_CLOTH_ORDER_TO_READY,
        payload,
    };
};
export const returnToPicking = (payload: any) => {
    return {
        type: RETURN_TO_PICKING,
        payload,
    };
};
export const saveClothOrder = (payload: any) => {
    return {
        type: SAVE_CLOTH_ORDER,
        payload,
    };
};
export const getShelfsList = () => {
    return {
        type: GET_SHELFS_LIST,
    };
};
export const setShelfsList = (payload: any) => {
    return {
        type: SET_SHELFS_LIST,
        payload,
    };
};