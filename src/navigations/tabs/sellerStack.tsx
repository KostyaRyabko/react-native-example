import React, {useEffect} from 'react';
import {useWindowDimensions} from 'react-native';
import { createStackNavigator, TransitionPresets } from '@react-navigation/stack';

import * as NavigationService from '../../services/NavigationService';

import SellerOrderScreen from '../../scenes/sellerOrder';
import SellerOrderItemScreen from '../../scenes/sellerOrderItem';
import SellerCreateOrderScreen from '../../scenes/sellerCreateOrder';
import OrderHistoryScreen from "../../scenes/orderHistory";

const Stack = createStackNavigator();

export const SellerStack = ({ navigation }) => {
  React.useEffect(() => {
    const unsubscribe = navigation.addListener('blur', () => {
      NavigationService.reset('SellerOrderScreen');
    });
    return unsubscribe;
  }, [navigation]);

  return (
    <Stack.Navigator
      initialRouteName="SellerOrderScreen"
      headerMode="none"
      screenOptions={{
        ...TransitionPresets.SlideFromRightIOS
      }}
    >
      <Stack.Screen
        name="SellerOrderScreen"
        component={SellerOrderScreen}
        options={{
          animationEnabled: false,
        }}
      />
      <Stack.Screen
        name="SellerOrderItemScreen"
        component={SellerOrderItemScreen}
        options={{
          animationEnabled: false,
        }}
      />
      <Stack.Screen
        name="SellerCreateOrderScreen"
        component={SellerCreateOrderScreen}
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
