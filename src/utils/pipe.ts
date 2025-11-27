export const pipe =
  (...fns: any[]) =>
  (value: any = '') =>
    fns.reduce((acc, fn) => fn(acc), value);
