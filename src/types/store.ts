import { ProductProps } from './product';
import { UserProps } from './auth';

export interface ActionProps<P = any> {
  type: string;
  payload?: P;
}

export interface SearchStateProps {
  searchResult: any[];
  stocks: any[];
  objects: any[];
  qrScanResponse: null | any;
  curStockScreen: null | any;
  qrCart: ProductProps[];
}

export interface CommonStateProps {
  error: null | any;
  success: null | any;
  loadingVisible: boolean;
  actionConfirmationVisible: boolean;
  scanCodeVisible: boolean;
  scanCodeData: null | any;
  scannedData: null | any;
}

export interface OrderProps {
  orderList: [] | any[];
  curOrderInfo: null | any;
  deliveredList: [] | any[];
  orderHistory: [] | any[];
  shippingList: [] | any[];
}
export interface TransfersProps {
  transfersList: [] | any[];
  clothesList: [] | any[];
  curOrderInfo: null | any[];
}

export interface AuthProps {
  token: null | string;
  loading: boolean;
  user: null | UserProps;
}

export interface SellerProps {
  sellerList: [] | any[];
  orderSearchItems: [] | any[];
  customers: [] | any[];
}

export interface DriverProps {
  base: {
    lat: null | number | string;
    lng: null | number | string;
  };
  driverList: [] | any[];
  driverOrders: [] | any[];
  baseModalVisible: boolean;
  orderPikedModalVisible: boolean;
}

export interface CarProps {
  carList: [] | any[];
  garagesList: [] | any[];
  driverHistory: [] | any[];
  orderHistory: [] | any[];
  driverList: [] | any[];
  history: [] | any[];
}

export interface RootReducerProps {
  search: SearchStateProps;
  common: CommonStateProps;
  auth: AuthProps;
  order: OrderProps;
  driver: DriverProps;
  seller: SellerProps;
  car: CarProps;
}
