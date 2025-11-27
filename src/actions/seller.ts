import {
  GET_SELLER_LIST,
  SELLER_APPROVE,
  SELLER_CANCEL,
  SET_SELLER_LIST,
  GET_SELLER_ORDER_SEARCH_ITEMS,
  SET_SELLER_ORDER_SEARCH_ITEMS,
  SELLER_SAVE_ORDER,
  SELLER_UPDATE_ORDER_ITEMS,
  GET_SELLER_CUSTOMERS,
  SET_SELLER_CUSTOMERS,
  GET_CONTACTS,
  SET_CONTACTS,
  SAVE_ORDER,
} from '../constants';

export const getSellerList = (payload) => {
  return {
    type: GET_SELLER_LIST,
    payload,
  };
};

export const setSellerList = (payload: any) => {
  return {
    type: SET_SELLER_LIST,
    payload,
  };
};

export const sellerApprove = (payload: any) => {
  return {
    type: SELLER_APPROVE,
    payload,
  };
};

export const sellerCancel = (payload: any) => {
  return {
    type: SELLER_CANCEL,
    payload,
  };
};

export const getSellerSearchOrderItem = (payload: any) => {
  return {
    type: GET_SELLER_ORDER_SEARCH_ITEMS,
    payload,
  };
};

export const setSellerSearchOrderItem = (payload: any) => {
  return {
    type: SET_SELLER_ORDER_SEARCH_ITEMS,
    payload,
  };
};

export const sellerSaveOrder = (payload: any) => {
  return {
    type: SELLER_SAVE_ORDER,
    payload,
  };
};

export const saveOrder = (payload: any) => {
  return {
    type: SAVE_ORDER,
    payload,
  };
};

export const sellerUpdateOrderItems = (payload: any) => {
  return {
    type: SELLER_UPDATE_ORDER_ITEMS,
    payload,
  };
};

export const getSellerCustomers = (payload: any) => {
  return {
    type: GET_SELLER_CUSTOMERS,
    payload,
  };
};

export const setSellerCustomers = (payload: any) => {
  return {
    type: SET_SELLER_CUSTOMERS,
    payload,
  };
};

export const getSellerContacts = (payload: any) => {
  return {
    type: GET_CONTACTS,
    payload,
  };
};

export const setSellerContacts = (payload: any) => {
  return {
    type: SET_CONTACTS,
    payload,
  };
};
