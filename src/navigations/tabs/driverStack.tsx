import React from 'react';
import {
  createStackNavigator,
  TransitionPresets,
} from '@react-navigation/stack';

import * as NavigationService from '../../services/NavigationService';

import DriverScreen from '../../scenes/driver';
import DriverPickScreen from '../../scenes/driverPick';
import DriverPickReturnScreen from '../../scenes/driverPickReturn';
import DriverDeliveryReturnScreen from '../../scenes/driverDeliveryReturn';
import DriverDeliverScreen from '../../scenes/driverDeliver';
import ConfirmDeliveryScreen from '../../scenes/confirmDelivery';
import DeliveryRouteScreen from '../../scenes/deliveryRoute';
import ChangeDateDriverScreen from '../../scenes/changeDateDriver';
import OrderHistoryScreen from "../../scenes/orderHistory";
import PhotoDeliveryScreen from "../../scenes/photoDelivery";
import ViewsPhotosScreen from "../../scenes/viewsPhotos";

const Stack = createStackNavigator();

export const DriverStack = ({ navigation }) => {
  React.useEffect(() => {
    const unsubscribe = navigation.addListener('blur', () => {
      NavigationService.reset('DriverScreen');
    });
    return unsubscribe;
  }, [navigation]);

  return (
    <Stack.Navigator
      initialRouteName='DriverScreen'
      headerMode='none'
      screenOptions={{
        ...TransitionPresets.SlideFromRightIOS,
      }}
    >
      <Stack.Screen
        name='DriverScreen'
        component={DriverScreen}
        options={{
          animationEnabled: false,
        }}
      />
      <Stack.Screen
        name='DriverPickScreen'
        component={DriverPickScreen}
        options={{
          animationEnabled: false,
        }}
      />
      <Stack.Screen
        name='DriverPickReturnScreen'
        component={DriverPickReturnScreen}
        options={{
          animationEnabled: false,
        }}
      />
      <Stack.Screen
        name='DriverDeliveryReturnScreen'
        component={DriverDeliveryReturnScreen}
        options={{
          animationEnabled: false,
        }}
      />
      <Stack.Screen
        name='DriverDeliverScreen'
        component={DriverDeliverScreen}
        options={{
          animationEnabled: false,
        }}
      />
      <Stack.Screen
        name='ConfirmDeliveryScreen'
        component={ConfirmDeliveryScreen}
        options={{
          animationEnabled: false,
        }}
      />
      <Stack.Screen
        name='DeliveryRouteScreen'
        component={DeliveryRouteScreen}
        options={{
          animationEnabled: false,
        }}
      />
      <Stack.Screen
       name='ChangeDateDriverScreen'
       component={ChangeDateDriverScreen}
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
