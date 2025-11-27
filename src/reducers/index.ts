import { combineReducers } from 'redux';
import common from './common';
import auth from './auth';
import search from './search';
import order from './order';
import driver from './driver';
import seller from './seller';
import car from './car';
import clothes from './clothes';

import { RootReducerProps } from '../types';

const rootReducer = combineReducers<RootReducerProps>({
  common,
  auth,
  search,
  order,
  driver,
  seller,
  car,
  clothes,
});

export default rootReducer;
