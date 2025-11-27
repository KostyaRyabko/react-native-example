import {
  SET_ORDER_INFO,
  SET_ORDER_LIST,
  UPDATE_ORDER_DATA,
  UPDATE_REOPENED_ORDER,
  SET_ORDERS_DELIVERED,
  SET_HISTORY_ORDER,
  SET_SHIPPING_LIST,
} from '../constants';

import { ActionProps, OrderProps } from '../types';

const initialState = {
  orderList: [],
  deliveredList: [],
  orderHistory: [],
  shippingList: [],
  curOrderInfo: null,
};

const order = (state: OrderProps = initialState, action: ActionProps) => {
  switch (action.type) {
    case SET_ORDER_LIST:
      return {
        ...state,
        orderList: action.payload,
      };
    case SET_HISTORY_ORDER:
      return {
        ...state,
        orderHistory: action.payload,
      };
    case SET_ORDERS_DELIVERED:
      return {
        ...state,
        deliveredList: action.payload,
      };

    case SET_ORDER_INFO:
      return {
        ...state,
        curOrderInfo: action.payload,
      };

    case SET_SHIPPING_LIST:
      return {
        ...state,
        shippingList: action.payload,
      };
    case UPDATE_ORDER_DATA:
      return {
        ...state,
        curOrderInfo: {
          ...state.curOrderInfo,
          ...action.payload,
        },
      };
    case UPDATE_REOPENED_ORDER:
      return {
        ...state,
        orderList: state.orderList.map((_order) =>
          _order.id === action.payload.id ? action.payload : _order,
        ),
      };
    default:
      return state;
  }
};

export default order;
