import { all, fork } from 'redux-saga/effects';
import { watchAuthSaga } from './auth';
import { watchSearchSaga } from './search';
import { watchActionSaga } from './action';
import { watchOrderSaga } from './order';
import { watchDriverSaga } from './driver';
import { watchSellerSaga } from './seller';
import { watchCarSaga } from './car';
import { watchClothesSaga } from './clothes';

export default function* rootSaga() {
  yield all([
    fork(watchAuthSaga),
    fork(watchSearchSaga),
    fork(watchActionSaga),
    fork(watchOrderSaga),
    fork(watchDriverSaga),
    fork(watchSellerSaga),
    fork(watchCarSaga),
    fork(watchClothesSaga),
  ]);
}
