import { RootReducerProps } from '../types';

export const getLoadingVisible = (state: RootReducerProps) =>
  state.common.loadingVisible;
export const getScanCodeData = (state: RootReducerProps) =>
  state.common.scanCodeData;
export const getScannedData = (state: RootReducerProps) =>
  state.common.scannedData;
