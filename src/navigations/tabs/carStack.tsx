import React from 'react';
import {
    createStackNavigator,
    TransitionPresets,
} from '@react-navigation/stack';

import * as NavigationService from '../../services/NavigationService';

import CarScreen from '../../scenes/car';
import SelectedCarScreen from '../../scenes/selectedCar';
import CarHistoryScreen from '../../scenes/carHistory';

const Stack = createStackNavigator();

export const CarStack = ({ navigation }) => {
    React.useEffect(() => {
        const unsubscribe = navigation.addListener('blur', () => {
            NavigationService.reset('CarScreen');
        });
        return unsubscribe;
    }, [navigation]);

    return (
        <Stack.Navigator
            initialRouteName='CarScreen'
            headerMode='none'
            screenOptions={{
                ...TransitionPresets.SlideFromRightIOS,
            }}
        >
            <Stack.Screen
                name='CarScreen'
                component={CarScreen}
                options={{
                    animationEnabled: false,
                }}
            />
            <Stack.Screen
                name='CarSelectScreen'
                component={SelectedCarScreen}
                options={{
                    animationEnabled: false,
                }}
            />
            <Stack.Screen
                name='CarHistoryScreen'
                component={CarHistoryScreen}
                options={{
                    animationEnabled: false,
                }}
            />
        </Stack.Navigator>
    );
};
