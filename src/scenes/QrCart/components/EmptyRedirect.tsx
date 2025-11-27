import React, { useEffect } from 'react';

const EmptyRedirect = ({ navigation }) => {
  useEffect(() => navigation.navigate('SearchItemScreen'), []);

  return <></>;
};

export default EmptyRedirect;
