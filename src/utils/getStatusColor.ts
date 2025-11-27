import { Colors } from '../styles';

export const getStatusColor = (status) => {
  // new Map?
  const colors = {
    1: Colors.lightBlue,
    2: Colors.darkBlue,
    3: Colors.yellow,
    4: Colors.green,
  };
  return colors[status] ?? Colors.lightBlue;
};
