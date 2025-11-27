import {
  SET_CURRENT_STOCK_SCREEN,
  SET_OBJECTS,
  SET_QRCODE_CART_ITEM,
  SET_SCAN_CODE,
  SET_SEARCH_RESULT,
  SET_STOCKS,
  CLEAR_QRCODE_CART_ITEMS,
  UPDATE_ITEM_AMOUNT,
} from '../constants';
import { SearchStateProps } from '../types';

const initialState = {
  searchResult: [],
  stocks: [],
  objects: [],
  qrScanResponse: null,
  curStockScreen: null,
  qrCart: [],
};

const setQrCartItems = (state, payload) => {
  const itemInCollection = state.qrCart.find((item) => item.id === payload.id);

  const tempArr = itemInCollection
    ? state.qrCart.map((item) =>
        item.id === itemInCollection.id && item.type !== 'tool'
          ? { ...item, amount: (item.amount += 1) }
          : item,
      )
    : [...state.qrCart, payload];

  const stateWithTool = [...state.qrCart, payload];

  const newState = payload.type !== 'tool' ? tempArr : stateWithTool;

  return {
    ...state,
    qrCart: newState,
  };
};

const search = (state: SearchStateProps = initialState, { type, payload }) => {
  switch (type) {
    case SET_SEARCH_RESULT:
      return {
        ...state,
        searchResult: payload,
      };
    case SET_STOCKS:
      return {
        ...state,
        stocks: payload,
      };
    case SET_OBJECTS:
      return {
        ...state,
        objects: payload,
      };
    case SET_SCAN_CODE:
      return {
        ...state,
        qrScanResponse: payload,
      };
    case SET_CURRENT_STOCK_SCREEN:
      return {
        ...state,
        curStockScreen: payload,
      };

    case SET_QRCODE_CART_ITEM:
      return setQrCartItems(state, payload);

    case UPDATE_ITEM_AMOUNT:
      return {
        ...state,
        qrCart: state.qrCart.map((product) =>
          product.id === payload.id
            ? { ...product, amount: +payload.value }
            : product,
        ),
      };

    case CLEAR_QRCODE_CART_ITEMS:
      return {
        ...state,
        qrCart: [],
      };

    default:
      return state;
  }
};

export default search;
