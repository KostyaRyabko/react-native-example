import { RootReducerProps } from '../types';

export const getSellerList = (state: RootReducerProps) =>
  state.seller.sellerList;
