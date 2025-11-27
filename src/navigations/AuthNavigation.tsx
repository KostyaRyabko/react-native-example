import React from 'react';
import { createStackNavigator, TransitionPresets } from '@react-navigation/stack';
import LoginScreen from '../scenes/login';
import ResetPasswordScreen from '../scenes/resetPassword';
import AppSettingsScreen from '../scenes/appSettings';

const Stack = createStackNavigator();

const AuthNavigation = () => {
  return (
    <Stack.Navigator
      initialRouteName="LoginScreen"
      headerMode="screen"
      screenOptions={{
        headerShown: false,
        gestureEnabled: false,
        ...TransitionPresets.SlideFromRightIOS
      }}
    >
      <Stack.Screen name="LoginScreen"         component={LoginScreen} />
      <Stack.Screen name="ResetPasswordScreen" component={ResetPasswordScreen} />
      <Stack.Screen name="AppSettingsScreen"   component={AppSettingsScreen} />
    </Stack.Navigator>
  );
};

export default AuthNavigation;
