import { ITEM_ACTION, SET_BAR_CODE } from '../constants';

import { ActionProps } from '../types';

export const itemAction = (payload: any): ActionProps => {
  return {
    type: ITEM_ACTION,
    payload,
  };
};

export const setBarCode = (payload: any): ActionProps => {
  return {
    type: SET_BAR_CODE,
    payload,
  };
};
