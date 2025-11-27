import { Id } from './shared';

export interface ProductProps {
  barcode: string | null;
  code: string;
  id: Id;
  isOnLager: boolean;
  name: string;
  onStock: null | any;
  positionId: Id;
  positionName: string;
  restStock: null | any;
  type: string;
  amount?: number;
  shelfName?: string;
}
