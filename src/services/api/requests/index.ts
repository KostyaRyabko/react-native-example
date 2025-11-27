import api from '../api';
import { getData } from '../../localStorage';
import { API_URL, API_KEY } from '../../../constants';
import { RequestProps } from '../../../types';

const prepareUrl = async (action: string) => {
  const result = await getData('app_server');
  let server = 'prod';
  if (result !== null) {
    server = result;
  }
  const url = API_URL[server];
  return {
    url: `${url}${action}`,
    apiKey: API_KEY[server],
  };
};

const buildQuery = (params: any) => {
  return Object.keys(params)
    .map((key) => key + '=' + params[key])
    .join('&');
};

export const login = async (params: any) => {
  const { url, apiKey } = await prepareUrl('Auth/login');
  return api.post(url, params, {
    'bel-api': apiKey,
  });
};

export const logout = async ({params, authToken}: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Auth/logout');
  return api.post(url, params,{
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const resetPassword = async (params: any) => {
  const { url, apiKey } = await prepareUrl('Auth/reset');
  return api.post(url, params, {
    'bel-api': apiKey,
  });
};

export const getUserInfo = async ({params, authToken}: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Auth/info');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const updateUserInfo = async ({params, authToken}: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Auth/update');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const searchItem = async ({ params, authToken }: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Item/search');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const searchGet = async ({ params, authToken }: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Item/get');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const searchStocks = async ({ params, authToken }: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Object/stocks');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const searchObjects = async ({ params, authToken }: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Object/list');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const objectSearch = async ({ params, authToken }: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Object/search');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const itemAction = async ({ params, authToken }: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Item/action2v');
  // below is an old one, accepts only one object. Above whould accept an array
  // const { url, apiKey } = await prepareUrl('Item/action');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const setBarcode = async ({ params, authToken }: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Item/set_barcode');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const searchQr = async ({ params, authToken }: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Item/qr');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const searchQrInvent = async ({ params, authToken }: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Inventorisation/qr');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const getOrderList = async ({ params, authToken }: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Order/list');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const getOrderInfo = async ({ params, authToken }: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Order/get');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const confirmOrder = async ({ params, authToken }: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Order/confirm');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const getHistoryOrder = async ({ params, authToken }: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Order/getOrderHistory');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const getDriverList = async ({ params, authToken }: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Driver/list');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const driverPick = async ({ params, authToken }: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Driver/pick');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const driverUnpick = async ({ params, authToken }: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Driver/unpick');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const driverUpdateBase = async ({ params, authToken }: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Driver/update_base');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const driverDeliver = async ({ params, authToken }: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Driver/deliver');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const driverDeliver2v = async ({ params, authToken }: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Driver/deliver2v');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const getOrdersDelivered = async ({
  params,
  authToken,
}: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Order/delivered');

  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const driverCancel = async ({ params, authToken }: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Driver/cancel');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const deliverReceivedByStock = async ({ params, authToken }: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Driver/deliverReceivedByStock');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const deliverReceivedByPersonal = async ({ params, authToken }: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Driver/deliverReceivedByPersonal');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const driverDelivered = async ({ params, authToken }: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Driver/delivered');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const changeDeliveryDate = async ({ params, authToken }: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Driver/changeDeliveryDate');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const driverOrders = async ({ params, authToken}: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Driver/orders');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const returnToReady = async ({ params, authToken}: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Driver/unpick');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const driverResort = async ({ params, authToken}: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Driver/resort');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const driverUpdateInvent = async ({
  params,
  authToken,
}: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Inventorisation/save');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const sellerList = async ({ params, authToken }: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Seller/list');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const sellerApprove = async ({ params, authToken }: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Seller/approve');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const sellerCancel = async ({ params, authToken }: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Seller/cancel');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const sellerSaveOrder = async ({ params, authToken }: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Seller/save_order');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const getContacts = async ({ params, authToken }: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Seller/contacts');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const sellerUpdateItems = async ({
  params,
  authToken,
}: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Seller/update_items');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const getSellerCustomers = async ({
  params,
  authToken,
}: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Seller/customers');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const reopenOrder = async ({ params, authToken }) => {
  const { url, apiKey } = await prepareUrl('Order/reopen');

  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const getShippingList = async ({ params, authToken }) => {
  const { url, apiKey } = await prepareUrl('Order/shippingList');

  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const carList = async ({ params, authToken }) => {
  const { url, apiKey } = await prepareUrl('Car/list');

  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const carGarages = async ({ params, authToken }) => {
  const { url, apiKey } = await prepareUrl('Car/garages');

  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const carSetPrimaryCar = async ({ params, authToken }) => {
  const { url, apiKey } = await prepareUrl('Car/setPrimaryCar');

  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const carGetCar = async ({ params, authToken }) => {
  const { url, apiKey } = await prepareUrl('Car/getCar');

  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const carParkCar = async ({ params, authToken }) => {
  const { url, apiKey } = await prepareUrl('Car/parkCar');

  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const carDriverHistory = async ({ params, authToken }) => {
  const { url, apiKey } = await prepareUrl('Car/driverHistory');

  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const carGetOrderHistory = async ({ params, authToken }) => {
  const { url, apiKey } = await prepareUrl('Car/getOrderHistory');

  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const carDriverList = async ({ params, authToken }) => {
  const { url, apiKey } = await prepareUrl('Car/driverList');

  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const carChangeDriver = async ({ params, authToken }) => {
  const { url, apiKey } = await prepareUrl('Car/changeDriver');

  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const carGetHistory = async ({ params, authToken }) => {
  const { url, apiKey } = await prepareUrl('Car/getHistory');

  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const getTransfersList = async ({ params, authToken }: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Order/transfersList');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};
export const getClothesList = async ({ params, authToken }: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Order/clothesList');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};

export const confirmOrderClothes = async ({ params, authToken }: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Order/confirmCloth');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};
export const confirmToPicking = async ({ params, authToken }: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Order/clothesPicking');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};
export const moveClothOrderToReady = async ({ params, authToken }: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Order/moveClothOrderToReady');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};
export const returnToPicking = async ({ params, authToken }: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Order/returnToPicking');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};
export const saveClothOrder = async ({ params, authToken }: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Order/saveClothOrder');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};


export const getTransfersOrder = async ({ params, authToken }: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Order/get');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};
export const getShelfs = async ({ params, authToken }: RequestProps) => {
  const { url, apiKey } = await prepareUrl('Order/getShelfs');
  return api.post(url, params, {
    'bel-api': apiKey,
    'bel-client-auth': authToken,
  });
};
