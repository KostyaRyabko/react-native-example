import React from 'react';
import {connect} from 'react-redux';
import {Text, View, StyleSheet, useWindowDimensions} from 'react-native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import propTypes from 'prop-types';
import {Colors, Typography} from '../../styles';

import {
    FontAwesome,
    MaterialCommunityIcons,
    Ionicons,
    Foundation,
} from '@expo/vector-icons';
import {setLoadingVisible} from '../../actions/common';

import {SearchStack} from '../tabs/searchStack';
import {OrderStack} from '../tabs/orderStack';
import {DriverStack} from '../tabs/driverStack';
import {SellerStack} from '../tabs/sellerStack';
import {CarStack} from '../tabs/carStack';
import {ClothesStack} from '../tabs/clothesStack';
import HomeScreen from '../../scenes/home';

import LocalizationContext from '../../context/LocalizationContext';

const styles = StyleSheet.create({
    iconContainer: {
        alignItems: 'center',
        width: 100,
    },
    iconText: {
        ...Typography.interRegular,
        fontSize: 12,
    },
});

const getRouteData = (route: {
    state: { routes: { [x: string]: any }; index: string | number };
}) => {
    if (route.state) {
        let data = route.state.routes[route.state.index];
        if (data.state) {
            data = getRouteData(data);
        }
        return data;
    }
    return null;
};

const Tab = createBottomTabNavigator();

const mapStateToProps = (state) => {
    return {
        user: state.auth.user,
    };
};

const mapDispatchToProps = (dispatch) => {
    return {
        _setLoadingVisible: (value) => dispatch(setLoadingVisible(value)),
    };
};

const HomeTabs = ({user, _setLoadingVisible}) => {
    const {t} = React.useContext(LocalizationContext);
    const [curRoute, setCurRoute] = React.useState(null);
    const {width, height} = useWindowDimensions();

    return (
        <Tab.Navigator
            screenOptions={({route}) => ({
                tabBarActiveTintColor: Colors.white,
                tabBarInactiveTintColor: Colors.weakGray,
                tabBarStyle: {
                    borderTopColor: 'transparent',
                    backgroundColor: Colors.primaryAccent,
                },
                tabBarItemStyle: {
                    alignItems: 'center',
                    justifyContent: 'center',
                },
                tabBarShowLabel: false,
                tabBarHideOnKeyboard: true,
            })}
            initialRouteName='SellerStack'
            backBehavior='initialRoute'
        >
            {user.roles.includes('seller') && (
                <Tab.Screen
                    name='SellerStack'
                    component={SellerStack}
                    options={({route}) => ({
                        tabBarIcon: ({color, size, focused}) => (
                            <View style={styles.iconContainer}>
                                <FontAwesome
                                    name='user'
                                    size={20}
                                    color={focused ? color : Colors.weakGray}
                                />
                                <Text
                                    style={{
                                        ...styles.iconText,
                                        color,
                                        fontSize: 10,
                                    }}
                                >
                                    {t('tabs.seller')}
                                </Text>
                            </View>
                        ),
                        headerShown: false
                    })}
                />
            )}

            {user.roles.includes('stock') && (
                <Tab.Screen
                    name='Stock'
                    component={OrderStack}
                    options={({route}) => ({
                        tabBarIcon: ({color, size, focused}) => (
                            <View style={styles.iconContainer}>
                                <Foundation
                                    name='graph-bar'
                                    size={20}
                                    color={focused ? color : Colors.weakGray}
                                />
                                <Text
                                    style={{
                                        ...styles.iconText,
                                        color,
                                        fontSize: 10,
                                    }}
                                >
                                    {t('tabs.lager')}
                                </Text>
                            </View>
                        ),
                        headerShown: false
                    })}
                    listeners={({navigation, route}) => ({
                        tabPress: (e) => {
                            setCurRoute(route.name);
                            if (route.name !== curRoute) {
                                _setLoadingVisible(true);
                            }
                        },
                    })}
                />
            )}

            {user.roles.includes('clothes') && (
                <Tab.Screen
                    name='Clothes'
                    component={ClothesStack}
                    options={({route}) => ({
                        tabBarIcon: ({color, size, focused}) => (
                            <View style={styles.iconContainer}>
                                <Ionicons
                                    name="md-shirt-sharp"
                                    size={20}
                                    color={focused ? color : Colors.weakGray}
                                />
                                <Text
                                    style={{
                                        ...styles.iconText,
                                        color,
                                        fontSize: 10,
                                    }}
                                >
                                    {t('tabs.clothes')}
                                </Text>
                            </View>
                        ),
                        headerShown: false
                    })}
                    listeners={({navigation, route}) => ({
                        tabPress: (e) => {
                            setCurRoute(route.name);
                            if (route.name !== curRoute) {
                                _setLoadingVisible(true);
                            }
                        },
                    })}
                />
            )}

            {user.roles.includes('driver') && (
                <Tab.Screen
                    name='Driver'
                    component={DriverStack}
                    options={({route}) => ({
                        tabBarIcon: ({color, size, focused}) => (
                            <View style={styles.iconContainer}>
                                <MaterialCommunityIcons
                                    name='truck'
                                    size={20}
                                    color={focused ? color : Colors.weakGray}
                                />

                                <Text
                                    style={{
                                        ...styles.iconText,
                                        color,
                                        fontSize: 10,
                                    }}
                                >
                                    {t('tabs.driver')}
                                </Text>
                            </View>
                        ),
                        headerShown: false
                    })}
                    listeners={({navigation, route}) => ({
                        tabPress: (e) => {
                            setCurRoute(route.name);
                            if (route.name !== curRoute) {
                                _setLoadingVisible(true);
                            }
                        },
                    })}
                />
            )}
            {user.roles.includes('driver') && (
                <Tab.Screen
                    name='Car'
                    component={CarStack}
                    options={({route}) => ({
                        tabBarIcon: ({color, size, focused}) => (
                            <View style={styles.iconContainer}>
                                <Ionicons
                                    name="ios-car"
                                    size={20}
                                    color={focused ? color : Colors.weakGray}
                                />
                                <Text
                                    style={{
                                        ...styles.iconText,
                                        color,
                                        fontSize: 10,
                                    }}
                                >
                                    {t('tabs.car')}
                                </Text>
                            </View>
                        ),
                        headerShown: false
                    })}
                    listeners={({navigation, route}) => ({
                        tabPress: (e) => {
                            setCurRoute(route.name);
                            if (route.name !== curRoute) {
                                _setLoadingVisible(true);
                            }
                        },
                    })}
                />
            )}

            {user.roles.includes('stock') && (
                <Tab.Screen
                    name='Search'
                    component={SearchStack}
                    options={({route}) => ({
                        tabBarIcon: ({color, size, focused}) => (
                            <View style={styles.iconContainer}>
                                <Ionicons
                                    name='ios-search'
                                    size={20}
                                    color={focused ? color : Colors.weakGray}
                                />

                                <Text
                                    style={{
                                        ...styles.iconText,
                                        color,
                                        fontSize: 10,
                                    }}
                                >
                                    {t('tabs.search')}
                                </Text>
                            </View>
                        ),
                        headerShown: false
                    })}
                />
            )}

            <Tab.Screen
                name='Settings'
                component={HomeScreen}
                options={({route}) => ({
                    tabBarLabel: t('tabs.settings'),
                    tabBarIcon: ({color, size, focused}) => (
                        <View style={styles.iconContainer}>
                            <FontAwesome
                                name='gear'
                                size={18}
                                color={focused ? color : Colors.weakGray}
                            />
                            <Text
                                style={{
                                    ...Typography.interRegular,
                                    fontSize: 10,
                                    color,
                                }}
                            >
                                {t('tabs.settings')}
                            </Text>
                        </View>
                    ),
                    headerShown: false
                })}
            />
        </Tab.Navigator>
    );
};

HomeTabs.propTypes = {
    user: propTypes.object.isRequired,
    _setLoadingVisible: propTypes.func.isRequired,
};

export default connect(mapStateToProps, mapDispatchToProps)(HomeTabs);
