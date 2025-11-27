import {
    GET_CAR_LIST,
    GET_GARAGES_LIST,
    PRIMARY_CAR,
    GET_CAR,
    GET_CAR_DRIVER_LIST,
    PARK_CAR,
    DRIVER_HISTORY,
    ORDER_HISTORY,
    SET_CAR_LIST,
    SET_GARAGES_LIST,
    SET_DRIVER_HISTORY,
    SET_ORDER_HISTORY,
    SET_CAR_DRIVER_LIST,
    CAR_CHANGE_DRIVER,
    CAR_GET_HISTORY,
    SET_CAR_HISTORY,
} from '../constants';

export const getCarList = () => {
    return {
        type: GET_CAR_LIST,
    };
};

export const getGaragesList = () => {
    return {
        type: GET_GARAGES_LIST,
    };
};

export const getCarDriverList = () => {
    return {
        type: GET_CAR_DRIVER_LIST,
    };
};

export const primaryCar = (payload: any) => {
    return {
        type: PRIMARY_CAR,
        payload,
    };
};

export const getCar = (payload: any) => {
    return {
        type: GET_CAR,
        payload,
    };
};

export const parkCar = (payload: any) => {
    return {
        type: PARK_CAR,
        payload,
    };
};

export const driverHistory = (payload: any) => {
    return {
        type: DRIVER_HISTORY,
        payload,
    };
};

export const orderHistory = (payload: any) => {
    return {
        type: ORDER_HISTORY,
        payload,
    };
};

export const changeDriver = (payload: any) => {
    return {
        type: CAR_CHANGE_DRIVER,
        payload,
    };
};

export const getHistory = (payload: any) => {
    return {
        type: CAR_GET_HISTORY,
        payload,
    };
};

export const setCarList = (payload: any) => {
    return {
        type: SET_CAR_LIST,
        payload,
    };
};

export const setGaragesList = (payload: any) => {
    return {
        type: SET_GARAGES_LIST,
        payload,
    };
};

export const setDriverHistory = (payload: any) => {
    return {
        type: SET_DRIVER_HISTORY,
        payload,
    };
};

export const setOrderHistory = (payload: any) => {
    return {
        type: SET_ORDER_HISTORY,
        payload,
    };
};

export const setCarDriverList = (payload: any) => {
    return {
        type: SET_CAR_DRIVER_LIST,
        payload,
    };
};

export const setCarHistory = (payload: any) => {
    return {
        type: SET_CAR_HISTORY,
        payload,
    };
};
