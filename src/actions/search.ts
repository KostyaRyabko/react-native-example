import {
  SEARCH_ITEM,
  SEARCH_OBJECTS,
  OBJECT_SEARCH,
  SEARCH_STOCKS,
  SET_OBJECTS,
  SET_SEARCH_RESULT,
  SET_STOCKS,
  SEARCH_QR_CODE,
  SET_SCAN_CODE,
  SET_CURRENT_STOCK_SCREEN,
  SET_QRCODE_CART_ITEM,
  CLEAR_QRCODE_CART_ITEMS,
  UPDATE_ITEM_AMOUNT,
  SEARCH_QR_INVENT_CODE
} from '../constants';
import { Id, ProductProps } from '../types';

export const searchItem = (payload: any) => {
  return {
    type: SEARCH_ITEM,
    payload,
  };
};

export const setSearchResult = (payload: any) => {
  return {
    type: SET_SEARCH_RESULT,
    payload,
  };
};

export const searchStocks = (payload: any) => {
  return {
    type: SEARCH_STOCKS,
    payload,
  };
};

export const setStocks = (payload: any) => {
  return {
    type: SET_STOCKS,
    payload,
  };
};

export const searchObjects = (payload: any) => {
  return {
    type: SEARCH_OBJECTS,
    payload,
  };
};

export const objectSearch = (payload: any) => {
  return {
    type: OBJECT_SEARCH,
    payload,
  };
};

export const setObjects = (payload: any) => {
  return {
    type: SET_OBJECTS,
    payload,
  };
};

export const searchQrCode = (payload: any) => {
  return {
    type: SEARCH_QR_CODE,
    payload,
  };
};

export const searchQrInventCode = (payload: any) => {
  return {
    type: SEARCH_QR_INVENT_CODE,
    payload,
  };
};

export const setScanCode = (payload: any) => {
  return {
    type: SET_SCAN_CODE,
    payload,
  };
};

export const setCartItem = (payload: ProductProps) => ({
  type: SET_QRCODE_CART_ITEM,
  payload,
});

export const clearQrCart = () => ({
  type: CLEAR_QRCODE_CART_ITEMS,
});

export const updateItemAmount = (id: Id, value: string) => ({
  type: UPDATE_ITEM_AMOUNT,
  payload: {
    id,
    value,
  },
});

export const setCurStockScreen = (payload: any) => {
  return {
    type: SET_CURRENT_STOCK_SCREEN,
    payload,
  };
};
