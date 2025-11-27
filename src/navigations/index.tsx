import React, { useEffect, useRef } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import * as NavigationService from '../services/NavigationService';

import MainNavigation from './MainNavigation';

const Router = () => {
  const ref = useRef(null);

  useEffect(() => {
    if (ref !== null && ref.current !== null) {
      NavigationService.setNavigator(ref.current);
    }
  }, []);

  return (
    <NavigationContainer ref={ref}>
      <MainNavigation />
    </NavigationContainer>
  );
};

export default Router;
