import { Id } from './shared';
import { ItemProps } from './item';

export interface CustomerProps {
  address: string;
  city: string;
  created_at: string;
  customer_mail_contact: string;
  email: string;
  extra_invoice_email: null | any;
  id: Id;
  invoice_email: string;
  name: string;
  orgnumber: string;
  primary_contact: string;
  vat: null | any;
  zip: string;
}

export interface ObjectProps {
  address: string;
  city: string;
  code: string;
  contact: string;
  contact_id: number;
  id: Id;
  items: number;
  name: string;
  zip: string;
}

export interface OrderListItemProps {
  address?: string;
  city?: string;
  contact_email?: string;
  contact_name?: string;
  contact_phone?: string;
  customer: CustomerProps;
  customer_contact_id?: number;
  customer_message?: null | string;
  created_at: string;
  date: string;
  id: Id;
  note: string;
  object: ObjectProps;
  positions: number;
  priority?: number;
  shipping_name?: string;
  status: number;
  title?: string;
  type?: number;
  zip?: string;
  items?: ItemProps;
}
