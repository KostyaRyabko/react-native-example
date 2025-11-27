import React from 'react';
import {
    createStackNavigator,
    TransitionPresets,
} from '@react-navigation/stack';

import * as NavigationService from '../../services/NavigationService';

import ClotheListScreen from '../../scenes/clothesList';
import TransfersItemScreen from '../../scenes/transfersItem';
import ClothesItemScreen from '../../scenes/clothesItem';
import ClothesInPrintingScreen from '../../scenes/clothesInPrinting';
import TransfersDoneScreen from '../../scenes/transfersDone';
import ClothesNotEnoughProductsScreen from '../../scenes/clothesNotEnoughProducts';
import ClothesEditScreen from '../../scenes/clothesEdit';
import OrderHistoryScreen from "../../scenes/orderHistory";
import PhotoDeliveryScreen from "../../scenes/photoDelivery";
import ViewsPhotosScreen from "../../scenes/viewsPhotos";
import EditOrderScreen from "../../scenes/editOrder";

const Stack = createStackNavigator();

export const ClothesStack = ({navigation}) => {
    React.useEffect(() => {
        const unsubscribe = navigation.addListener('blur', () => {
            NavigationService.reset('ClotheListScreen');
        });
        return unsubscribe;
    }, [navigation]);

    return (
        <Stack.Navigator
            initialRouteName='ClotheListScreen'
            headerMode='none'
            screenOptions={{
                ...TransitionPresets.SlideFromRightIOS,
            }}
        >
            <Stack.Screen
                name='ClotheListScreen'
                component={ClotheListScreen}
                options={{
                    animationEnabled: false,
                }}
            />
            <Stack.Screen
                name='TransfersItemScreen'
                component={TransfersItemScreen}
                options={{
                    animationEnabled: false,
                }}
            />
            <Stack.Screen
                name='ClothesItemScreen'
                component={ClothesItemScreen}
                options={{
                    animationEnabled: false,
                }}
            />
            <Stack.Screen
                name='ClothesInPrintingScreen'
                component={ClothesInPrintingScreen}
                options={{
                    animationEnabled: false,
                }}
            />
            <Stack.Screen
                name='TransfersDoneScreen'
                component={TransfersDoneScreen}
                options={{
                    animationEnabled: false,
                }}
            />
            <Stack.Screen
                name='ClothesNotEnoughProductsScreen'
                component={ClothesNotEnoughProductsScreen}
                options={{
                    animationEnabled: false,
                }}
            />
            <Stack.Screen
                name='ClothesEditScreen'
                component={ClothesEditScreen}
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
            <Stack.Screen
                name='EditOrderScreen'
                component={EditOrderScreen}
                options={{
                    animationEnabled: false,
                }}
            />
        </Stack.Navigator>
    );
};
