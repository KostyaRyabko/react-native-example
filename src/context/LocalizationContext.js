import React from 'react';
 
const LocalizationContext = React.createContext({
  t: (key, data) => {},
  locale: {},
});
 
export default LocalizationContext;
