import {
  SET_DRIVER_LIST,
  SET_BASE,
  SET_BASE_MODAL_VISIBLE,
  SET_ORDER_PIKED_MODAL_VISIBLE,
  SET_DRIVER_DELIVERED,
  SET_DRIVER_ORDERS,
} from '../constants';

import { DriverProps, ActionProps } from '../types';

const initialState = {
  base: {
    lat: null,
    lng: null,
  },
  driverList: [],
  deliveredDriverList: [],
  driverOrders: [],
  baseModalVisible: false,
  orderPikedModalVisible: false,
};

const driver = (state: DriverProps = initialState, action: ActionProps) => {
  switch (action.type) {
    case SET_DRIVER_LIST: {
      return {
        ...state,
        driverList: action.payload,
      };
    }
    case SET_BASE: {
      return {
        ...state,
        base: action.payload,
      };
    }
    case SET_BASE_MODAL_VISIBLE: {
      return {
        ...state,
        baseModalVisible: action.payload,
      };
    }
    case SET_ORDER_PIKED_MODAL_VISIBLE: {
      return {
        ...state,
        orderPikedModalVisible: action.payload,
      };
    }
    case SET_DRIVER_DELIVERED: {
      return {
        ...state,
        deliveredDriverList: action.payload,
      };
    }
    case SET_DRIVER_ORDERS: {
      return {
        ...state,
        driverOrders: action.payload,
      };
    }
    default:
      return state;
  }
};

export default driver;
