import React from 'react';
import {
  createStackNavigator,
  TransitionPresets,
} from '@react-navigation/stack';

import * as NavigationService from '../../services/NavigationService';

import OrderListScreen from '../../scenes/orderList';
import OrderItemScreen from '../../scenes/orderItem';
import OrderReturnScreen from '../../scenes/orderReturn';
import OrderHistoryScreen from "../../scenes/orderHistory";
import EditOrderScreen from "../../scenes/editOrder";
import ReturnToolScreen from "../../scenes/returnTool";
import PhotoDeliveryScreen from "../../scenes/photoDelivery";
import ViewsPhotosScreen from "../../scenes/viewsPhotos";

const Stack = createStackNavigator();

export const OrderStack = ({ navigation }) => {
  React.useEffect(() => {
    const unsubscribe = navigation.addListener('blur', () => {
      NavigationService.reset('OrderListScreen');
    });
    return unsubscribe;
  }, [navigation]);

  return (
    <Stack.Navigator
      initialRouteName='OrderListScreen'
      headerMode='none'
      screenOptions={{
        ...TransitionPresets.SlideFromRightIOS,
      }}
    >
      <Stack.Screen
        name='OrderListScreen'
        component={OrderListScreen}
        options={{
          animationEnabled: false,
        }}
      />
      <Stack.Screen
        name='OrderItemScreen'
        component={OrderItemScreen}
        options={{
          animationEnabled: false,
        }}
      />
      <Stack.Screen
        name='OrderReturnScreen'
        component={OrderReturnScreen}
        options={{
          animationEnabled: false,
        }}
      />
      <Stack.Screen
        name='ReturnToolScreen'
        component={ReturnToolScreen}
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
      <Stack.Screen
        name="EditOrderScreen"
        component={EditOrderScreen}
        options={{
          animationEnabled: false,
        }}
        />
        <Stack.Screen
            name='PhotoDeliveryScreen'
            component={PhotoDeliveryScreen}
            options={{
                animationEnabled: false,
            }}
        />
        <Stack.Screen
            name='ViewsPhotosScreen'
            component={ViewsPhotosScreen}
            options={{
                animationEnabled: false,
            }}
        />
    </Stack.Navigator>
  );
};
