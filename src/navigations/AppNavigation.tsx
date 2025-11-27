import React from 'react';
import { createStackNavigator, TransitionPresets } from '@react-navigation/stack';
import { Platform } from 'react-native';

import HomeTabs from './tabs';
import WebViewScreen from '../scenes/webView';
import QRCodeScannerScreen from '../scenes/qrCodeScanner';

const Stack = createStackNavigator();

const AppNavigation = () => {
  return (
    <Stack.Navigator
      initialRouteName="HomeTabs"
      headerMode="screen"
      screenOptions={{
        headerShown: false,
        gestureEnabled: false,
        ...TransitionPresets.SlideFromRightIOS
      }}
    >
      <Stack.Screen name="HomeTabs"            component={HomeTabs} />
      <Stack.Screen name="WebViewScreen"       component={WebViewScreen} options={{
          headerShown: true,
          headerBackTitle: Platform.OS === 'ios' ? 'Tillbaka' : '',
          headerTitle: Platform.OS === 'ios' ? '' : 'Tillbaka',
          headerTintColor: '#000',
        }}
      />
      <Stack.Screen
        name="QRCodeScannerScreen"
        component={QRCodeScannerScreen}
        options={{
          animationEnabled: false,
        }}
      />
    </Stack.Navigator>
  );
};

export default AppNavigation;
