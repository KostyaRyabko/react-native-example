import {
  CONFIRM_ORDER,
  GET_ORDER_INFO,
  SET_ORDER_INFO,
  GET_ORDER_LIST,
  SET_ORDER_LIST,
  UPDATE_ORDER_DATA,
  REOPEN_ORDER,
  UPDATE_REOPENED_ORDER,
  SET_ORDERS_DELIVERED,
  GET_ORDERS_DELIVERED,
  GET_HISTORY_ORDER,
  SET_HISTORY_ORDER,
  GET_SHIPPING_LIST,
  SET_SHIPPING_LIST,
} from '../constants';
import { Id } from '../types';

export const getOrderList = (payload: any) => {
  return {
    type: GET_ORDER_LIST,
    payload,
  };
};

export const setOrderList = (payload: any) => {
  return {
    type: SET_ORDER_LIST,
    payload,
  };
};

export const getShippingList = () => {
  return {
    type: GET_SHIPPING_LIST,
  };
};

export const setShippingList = (payload: any) => {
  return {
    type: SET_SHIPPING_LIST,
    payload,
  };
};

export const getHistoryOrder = (payload: any) => {
  return {
    type: GET_HISTORY_ORDER,
    payload,
  };
};

export const setHistoryOrder = (payload: any) => {
  return {
    type: SET_HISTORY_ORDER,
    payload,
  };
};

export const getOrdersDelivered = (payload?: any) => ({
  type: GET_ORDERS_DELIVERED,
  payload,
});

export const setOrdersDelivered = (payload: any) => ({
  type: SET_ORDERS_DELIVERED,
  payload,
});

export const getOrderInfo = (payload: any) => {
  return {
    type: GET_ORDER_INFO,
    payload,
  };
};

export const setOrderInfo = (payload: any) => {
  return {
    type: SET_ORDER_INFO,
    payload,
  };
};

export const updateOrderData = (payload: any) => {
  return {
    type: UPDATE_ORDER_DATA,
    payload,
  };
};

export const confirmOrder = (payload: any) => {
  return {
    type: CONFIRM_ORDER,
    payload,
  };
};

export const reopenOrder = (id: Id) => ({
  type: REOPEN_ORDER,
  payload: id,
});

export const updateReopenedOrder = (data) => ({
  type: UPDATE_REOPENED_ORDER,
  payload: data,
});
