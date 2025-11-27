import {
  SET_SELLER_CUSTOMERS,
  SET_SELLER_LIST,
  SET_SELLER_ORDER_SEARCH_ITEMS,
  SET_CONTACTS
} from '../constants';

const initialState = {
  sellerList: [],
  orderSearchItems: [],
  customers: [],
  contacts: [],
};

const seller = (state = initialState, action) => {
  switch (action.type) {
    case SET_SELLER_LIST: {
      return {
        ...state,
        sellerList: action.payload,
      };
    }
    case SET_SELLER_ORDER_SEARCH_ITEMS: {
      return {
        ...state,
        orderSearchItems: action.payload,
      };
    }
    case SET_SELLER_CUSTOMERS: {
      return {
        ...state,
        customers: action.payload,
      };
    }
    case SET_CONTACTS: {
      return {
        ...state,
        contacts: action.payload,
      };
    }
    default: return state;
  }
};

export default seller;
