import { RootReducerProps, UserProps } from '../types';

export const getToken = (state: RootReducerProps) => state.auth.token;
export const getUser = (state: RootReducerProps): UserProps => state.auth.user;
