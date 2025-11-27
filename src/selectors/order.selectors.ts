import { RootReducerProps } from '../types';

export const getCurrentOrder = (state: RootReducerProps) =>
  state.order.curOrderInfo;

export const getDeliveredOrders = (state: RootReducerProps) =>
  state.order.deliveredList;
