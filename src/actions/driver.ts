import {
  GET_DRIVER_LIST,
  SET_DRIVER_LIST,
  SET_BASE,
  DRIVER_UPDATE_BASE,
  DRIVER_PICK,
  DRIVER_PICK_RETURN,
  DRIVER_UNPICK,
  DRIVER_DELIVER,
  SET_BASE_MODAL_VISIBLE,
  SET_ORDER_PIKED_MODAL_VISIBLE,
  UPDATE_INVENT_ITEM,
  DRIVER_CANCEL,
  DELIVER_RECEIVED_BY_STOCK,
  DELIVER_RECEIVED_BY_PERSONAL,
  GET_DRIVER_DELIVERED,
  SET_DRIVER_DELIVERED,
  CHANGE_DELIVERY_DATE,
  GET_DRIVER_ORDERS,
  SET_DRIVER_ORDERS,
  DRIVER_DELIVER2V,
  RETURN_TO_READY,
  DRIVER_RESORT,
} from '../constants';

export const updateInvent = (payload: any) => ({
  type: UPDATE_INVENT_ITEM,
  payload,
});

export const getDriverList = (payload: any) => {
  return {
    type: GET_DRIVER_LIST,
    payload
  };
};

export const setDriverList = (payload: any) => {
  return {
    type: SET_DRIVER_LIST,
    payload,
  };
};

export const setBase = (payload: any) => {
  return {
    type: SET_BASE,
    payload,
  };
};

export const driverUpdateBase = (payload: any) => {
  return {
    type: DRIVER_UPDATE_BASE,
    payload,
  };
};

export const driverPick = (payload: any) => {
  return {
    type: DRIVER_PICK,
    payload,
  };
};
export const driverPickReturn = (payload: any) => {
  return {
    type: DRIVER_PICK_RETURN,
    payload,
  };
};
export const driverUnpick = (payload: any) => {
  return {
    type: DRIVER_UNPICK,
    payload,
  };
};

export const driverDeliver = (payload: any) => {
  return {
    type: DRIVER_DELIVER,
    payload,
  };
};

export const driverDeliver2v = (payload: any) => {
  return {
    type: DRIVER_DELIVER2V,
    payload,
  };
};

export const setBaseModalVisible = (payload: any) => {
  return {
    type: SET_BASE_MODAL_VISIBLE,
    payload,
  };
};

export const setOrderPickedModalVisible = (payload: any) => {
  return {
    type: SET_ORDER_PIKED_MODAL_VISIBLE,
    payload,
  };
};

export const driverCancel = (payload: any) => {
  return {
    type: DRIVER_CANCEL,
    payload,
  };
};

export const deliverReceivedByStock = (payload: any) => {
  return {
    type: DELIVER_RECEIVED_BY_STOCK,
    payload,
  };
};

export const deliverReceivedByPersonal = (payload: any) => {
  return {
    type: DELIVER_RECEIVED_BY_PERSONAL,
    payload,
  };
};

export const getDriverDelivered = (payload: any) => {
  return {
    type: GET_DRIVER_DELIVERED,
    payload,
  };
};

export const setDriverDelivered = (payload: any) => {
  return {
    type: SET_DRIVER_DELIVERED,
    payload,
  };
};

export const setChangeDeliveryDate = (payload: any) => {
  return {
    type: CHANGE_DELIVERY_DATE,
    payload,
  };
};

export const getDriverOrders = (payload: any) => {
  return {
    type: GET_DRIVER_ORDERS,
    payload,
  };
};

export const setDriverOrders = (payload: any) => {
  return {
    type: SET_DRIVER_ORDERS,
    payload,
  };
};

export const returnToReady = (payload: any) => {
  return {
    type: RETURN_TO_READY,
    payload,
  };
};

export const driverResort = (payload: any) => {
  return {
    type: DRIVER_RESORT,
    payload,
  };
};