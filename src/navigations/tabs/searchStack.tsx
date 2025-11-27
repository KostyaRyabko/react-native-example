import React from 'react';
import {
  createStackNavigator,
  TransitionPresets,
} from '@react-navigation/stack';

import * as NavigationService from '../../services/NavigationService';

import ToolItemScreen from '../../scenes/toolItem';
import MatLoanItemScreen from '../../scenes/matLoanItem';
import SearchItemScreen from '../../scenes/searchItem';
import QrCart from '../../scenes/QrCart';
import OrderHistoryScreen from "../../scenes/orderHistory";
import OrderItemScreenInvent from '../../scenes/qrCodeInventorisation';


const Stack = createStackNavigator();

export const SearchStack = ({ navigation }) => {
  React.useEffect(() => {
    const unsubscribe = navigation.addListener('blur', () => {
      NavigationService.reset('SearchItemScreen');
    });
    return unsubscribe;
  }, [navigation]);

  return (
    <Stack.Navigator
      initialRouteName='SearchItemScreen'
      headerMode='none'
      screenOptions={{
        ...TransitionPresets.SlideFromRightIOS,
      }}
    >
      <Stack.Screen
        name='SearchItemScreen'
        component={SearchItemScreen}
        options={{
          animationEnabled: false,
        }}
      />
      <Stack.Screen
        name='ToolItemScreen'
        component={ToolItemScreen}
        options={{
          animationEnabled: false,
        }}
      />
      <Stack.Screen
        name='MatLoanItemScreen'
        component={MatLoanItemScreen}
        options={{
          animationEnabled: false,
        }}
      />
      <Stack.Screen
        name='OrderItemScreenInvent'
        component={OrderItemScreenInvent}
        options={{
          animationEnabled: false,
        }}
      />
      <Stack.Screen
        name='QrCart'
        component={QrCart}
        options={{
          animationEnabled: false,
        }}
      />
      <Stack.Screen
        name='OrderHistoryScreen'
        component={OrderHistoryScreen}
        options={{
            animationEnabled: false,
      }}
    />
    </Stack.Navigator>
  );
};
