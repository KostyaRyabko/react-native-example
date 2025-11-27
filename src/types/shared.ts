export type Id = number | string;

export interface RequestProps {
  params: any;
  authToken: string;
}

export interface TabProps {
  onClick: () => {};
}
