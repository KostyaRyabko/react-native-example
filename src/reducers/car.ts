import {
    SET_CAR_LIST,
    SET_GARAGES_LIST,
    SET_DRIVER_HISTORY,
    SET_ORDER_HISTORY,
    SET_CAR_DRIVER_LIST,
    SET_CAR_HISTORY,
} from '../constants';

import { CarProps, ActionProps } from '../types';

const initialState = {
    carList: [],
    garagesList: [],
    driverHistory: [],
    orderHistory: [],
    driverList: [],
    history: [],
};

const car = (state: CarProps = initialState, action: ActionProps) => {
    switch (action.type) {
        case SET_CAR_LIST: {
            return {
                ...state,
                carList: action.payload,
            };
        }
        case SET_GARAGES_LIST: {
            return {
                ...state,
                garagesList: action.payload,
            };
        }
        case SET_DRIVER_HISTORY: {
            return {
                ...state,
                driverHistory: action.payload,
            };
        }
        case SET_ORDER_HISTORY: {
            return {
                ...state,
                orderHistory: action.payload,
            };
        }
        case SET_CAR_DRIVER_LIST: {
            return {
                ...state,
                driverList: action.payload,
            };
        }
        case SET_CAR_HISTORY: {
            return {
                ...state,
                history: action.payload,
            };
        }
        default:
            return state;
    }
};

export default car;
