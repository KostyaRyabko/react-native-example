import { Id } from './shared';

export interface MaterialItemProps {
  amount: string;
  code: string;
  id: Id;
  name: string;
  onStock: string;
  reservation_id: Id;
  rest: number;
  value: number;
}

export interface ItemProps {
  loan: any[];
  material: MaterialItemProps[];
  tooltype: any[];
}

export interface ToolItemProps {}
