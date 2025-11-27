import { RootReducerProps } from '../types';

export const getSearchResult = (state: RootReducerProps) =>
  state.search.searchResult;
export const getCart = (state: RootReducerProps) => state.search.qrCart;
