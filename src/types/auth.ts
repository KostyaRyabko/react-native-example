import { Id } from './shared';

export interface UserProps {
  app_auth_token: string;
  email: string;
  id: Id;
  name: string;
  phone: string;
  roles: string[];
  defaultLagerName: string;
  defaultLager: string;
}
