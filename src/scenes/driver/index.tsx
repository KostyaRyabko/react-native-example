import React, {useEffect, useRef, useState} from 'react';
import {connect} from 'react-redux';
import PropTypes from 'prop-types';
import {View, Text, TouchableOpacity, SafeAreaView, Platform, useWindowDimensions} from 'react-native';
import {FontAwesome} from '@expo/vector-icons';

import LocalizationContext from '../../context/LocalizationContext';
import Tabs from '../../components/Tabs.component';

import {getLocationPermission} from '../../services/permisions/location';
import {geocode} from '../../services/google/geocode';

import {driverStyle} from './style';
import {Colors, useCommonStyle} from '../../styles';

import {setLoadingVisible} from '../../actions/common';
import {
    getDriverList,
    driverUpdateBase,
    setBaseModalVisible,
    getDriverDelivered,
} from '../../actions/driver';

import KeyboardAvoidingComponent from '../../components/KeyboardAvoidingComponent';
import ChangeBaseModal from '../../components/ChangeBaseModal';
import ListView from './components/ListView';
import SortableListView from './components/SortableListView';
import DriverHistory from '../driverHistory';
import SelectField from "../../components/SelectField";
import propTypes from "prop-types";
import CheckboxField from "../../components/CheckboxField";
import Button from "../../components/Button";
import {ScrollView} from 'react-native-gesture-handler';


const mapStateToProps = (state) => {
    return {
        driverList: state.driver.driverList,
        loadingVisible: state.common.loadingVisible,
        baseModalVisible: state.driver.baseModalVisible,
        base: state.driver.base,
        deliveredOrders: state.driver.deliveredDriverList,
        user: state.auth.user,
    };
};

const mapDispatchToProps = (dispatch) => {
    return {
        _getDriverList: (value) => dispatch(getDriverList(value)),
        _setLoadingVisible: (value) => dispatch(setLoadingVisible(value)),
        _driverUpdateBase: (value) => dispatch(driverUpdateBase(value)),
        _setBaseModalVisible: (value) => dispatch(setBaseModalVisible(value)),
        _getDriverDelivered: (value) => dispatch(getDriverDelivered(value)),
    };
};

const DriverScreen = ({
                          navigation,
                          _getDriverList,
                          driverList,
                          _setLoadingVisible,
                          loadingVisible,
                          _driverUpdateBase,
                          baseModalVisible,
                          _setBaseModalVisible,
                          base,
                          user,
                          deliveredOrders,
                          _getDriverDelivered,
                      }) => {
    const {t} = React.useContext(LocalizationContext);
    const {common} = useCommonStyle();
    const {commonStyles, selectStyles} = driverStyle();
    const isMountedRef = useRef(null);
    const [loading, setLoading] = useState(false);
    const [pickOrders, setPickOrders] = useState([]);
    const [deliverOrders, setDeliverOrders] = useState([]);
    const [bothOrders, setBothOrders] = useState([]);
    const [returnOrders, setReturnOrders] = useState([]);
    const [deliveredListOrders, setDeliveredListOrders] = useState([]);
    const [drivers, setDrivers] = useState([]);
    const [selectDriver, setSelectDriver] = useState('');
    const [baseData, setBaseData] = useState({});
    const [activeTab, setActiveTab] = useState('ready');
    const [activeReadyTab, setActiveReadyTab] = useState('pick_up');
    const {width, height} = useWindowDimensions();

    const tabs = [
        {
            title: 'driver.ready',
            value: 'ready',
        },
        {
            title: 'driver.my_stops',
            value: 'my_stops',
        },
        {
            title: 'orders.delivered',
            value: 'delivered',
        },
        {
            title: 'common.history',
            value: 'history',
        },
    ];

    const readyTabs = [
        {
            title: 'driver.pick_up',
            value: 'pick_up',
        },
        {
            title: 'driver.return_order',
            value: 'return_order',
        },
        {
            title: 'driver.both',
            value: 'both',
        },
    ];

    useEffect(() => {
        isMountedRef.current = true;
        const unsubscribe = navigation.addListener('focus', () => {
            isMountedRef.current = true;
            if (isMountedRef.current) {
                _getDriverList();
            }
        });
        return () => {
            isMountedRef.current = false;
            unsubscribe();
        };
    }, [navigation]);

    useEffect(() => {
        isMountedRef.current = true;
        if (isMountedRef.current) {
            if (driverList) {
                let _deliverOrders = [];
                let _driverList = [];

                driverList.forEach((item) => {
                    if (item.status === 3) {
                        _deliverOrders.push(item);

                        if (item?.car?.used_by_user && _driverList.findIndex((driver) => driver.value === item?.car?.used_by_user?.id) === -1) {
                            _driverList = [..._driverList, {
                                label: item.car.used_by_user?.name,
                                value: item.car.used_by_user?.id,
                            }];
                        }
                    }
                });
                filterReadyOrders();
                setDeliverOrders(_deliverOrders);
                setDrivers(_driverList);
            }
            _getDriverDelivered();
        }
            setLoading(false);
        return () => {
            isMountedRef.current = false;
        };
    }, [driverList]);

    useEffect(() => {
        setLoading(false);
    },[deliveredOrders]);

    useEffect(() => {
        isMountedRef.current = true;
        if (isMountedRef.current) {
            if (baseModalVisible) {
                _setLoadingVisible(true);
                if (
                    base.lat == null ||
                    base.lng == null ||
                    base.lat == 'null' ||
                    base.lng == 'null'
                ) {
                    getLocationPermission().then((result) => {
                        if (result === false) {
                            _setLoadingVisible(false);
                            alert('Error location');
                        } else {
                            let _point = {
                                latitude: result.coords.latitude,
                                longitude: result.coords.longitude,
                            };
                            geocode(_point).then((result) => {
                                const addressComponents = result.results[0]
                                    ? result.results[0].address_components
                                    : {};
                                setBaseData({
                                    addressComponents,
                                    _point,
                                });
                                _setLoadingVisible(false);
                            });
                        }
                    });
                } else {
                    let _point = {
                        latitude: base.lat,
                        longitude: base.lng,
                    };
                    geocode(_point).then((result) => {
                        const addressComponents = result.results[0]
                            ? result.results[0].address_components
                            : {};
                        setBaseData({
                            addressComponents,
                            _point,
                        });
                        _setLoadingVisible(false);
                    });
                }
            }
        }
        return () => {
            isMountedRef.current = false;
        };
    }, [base, baseModalVisible]);

    useEffect(() => {
        isMountedRef.current = true;
        if (isMountedRef.current) {
            if (activeTab === 'delivered' || activeTab === 'my_stops') filterOrder(selectDriver);
        }
        return () => {
            isMountedRef.current = false;
        };
    }, [activeTab]);

    const filterOrder = (selectDriver) => {
        if (activeTab === 'delivered') {
            let filteredOrder = deliveredOrders.filter((item) => item?.car?.used_by_user?.id === selectDriver || !selectDriver);
            setDeliveredListOrders(filteredOrder);
        } else if (activeTab === 'my_stops' && driverList) {
            let _deliverOrders = [];
            driverList.forEach((item) => {
                if (item.status === 3 && (item?.car?.used_by_user?.id === selectDriver || !selectDriver)) {
                    _deliverOrders.push(item);
                }
            });
            setDeliverOrders(_deliverOrders);
        }
    };

    const filterReadyOrders = () => {
        let _pickOrders = [];
        let _returnOrders = [];
        let _bothOrders = [];

        driverList.forEach((item) => {
            if (item.status === 2) {
                _pickOrders.push(item);
                _bothOrders.push(item);
            }

            if (item.type === 2 && item.status !== 3) {
                _returnOrders.push(item);
                _bothOrders.push(item);
            }
        });

        setPickOrders(_pickOrders);
        setReturnOrders(_returnOrders);
        setBothOrders(_bothOrders);
    }
    const getCountOrder = () => {
        let _pickOrders = [];
        let _returnOrders = [];
        let _bothOrders = [];

        driverList.forEach((item) => {
            if (item.status === 2) {
                _pickOrders.push(item);
                _bothOrders.push(item);
            }

            if (item.type === 2 && item.status !== 3) {
                _returnOrders.push(item);
                _bothOrders.push(item);
            }
        });
        if (activeReadyTab == 'pick_up') return _pickOrders.length - pickOrders.length;
        if (activeReadyTab == 'return_order') return _returnOrders.length - returnOrders.length;
        if (activeReadyTab == 'both') return _bothOrders.length - bothOrders.length;

        return 0;
    }

    const changeSelectDriver = (data) => {
        setSelectDriver(data);
        if (Platform.OS === "android" && selectDriver !== data) filterOrder(data);
    };

    const onRefresh = () => {
        setLoading(true)
        if (activeTab === 'delivered') _getDriverDelivered({ loading: false });
        else _getDriverList({ loading: false });
    };

    return (
        <KeyboardAvoidingComponent>
            <SafeAreaView style={commonStyles.container}>
                <View style={common.header}>
                    <Text style={commonStyles.headerTitle}>{t('orders.title')}</Text>
                    <TouchableOpacity
                        style={commonStyles.changeView}
                        onPress={() => {
                            _setBaseModalVisible(true);
                        }}
                    >
                        <FontAwesome name='home' size={36} color={Colors.primaryAccent}/>
                    </TouchableOpacity>
                </View>

                <Tabs tabs={tabs} activeTab={activeTab} onSelect={(tab) => {
                    _getDriverList();
                    setActiveTab(tab);
                }}/>
                {(activeTab == 'my_stops' || activeTab == 'delivered') && (user.roles.includes('seller') || user.is_superadmin) &&
                    <View style={commonStyles.selectWrapper}>
                        <SelectField
                            style={selectStyles}
                            value={selectDriver}
                            onDone={filterOrder}
                            onChange={(value) => changeSelectDriver(value)}
                            items={drivers}
                            placeholder={{
                                label: t('search_item.select_object'),
                                color: Colors.placeholderText,
                            }}
                        />
                    </View>}

                <View style={commonStyles.listWrapper}>
                    {activeTab === 'ready' && (
                        <View style={commonStyles.deliverList}>
                            <Tabs tabs={readyTabs} activeTab={activeReadyTab} onSelect={setActiveReadyTab}/>
                            {activeReadyTab === 'pick_up' && (
                                <ListView
                                    orderList={pickOrders}
                                    type='pick_up'
                                    showNote={true}
                                    user={user}
                                    loading={loading}
                                    onRefresh={onRefresh}
                                />
                            )}
                            {activeReadyTab === 'return_order' && (
                                <ListView
                                    orderList={returnOrders}
                                    type='return_order'
                                    showNote={true}
                                    user={user}
                                    loading={loading}
                                    onRefresh={onRefresh}
                                />
                            )}
                            {activeReadyTab === 'both' && (
                                <ListView
                                    orderList={bothOrders}
                                    type={'both'}
                                    showNote={true}
                                    user={user}
                                    loading={loading}
                                    onRefresh={onRefresh}
                                />
                            )}
                        </View>
                    )}

                    {activeTab === 'my_stops' && (
                        <ScrollView enabled={width > height} contentContainerStyle={{flexGrow: 1}} style={{flex: 1}}>
                            <View style={commonStyles.pickUpList}>
                                <SortableListView
                                    data={deliverOrders}
                                    showNote={true}
                                    refreshing={loading}
                                    onRefresh={onRefresh}
                                />
                            </View>
                        </ScrollView>
                    )}

                    {activeTab === 'delivered' && (
                        <View style={commonStyles.pickUpList}>
                            <ListView
                                orderList={deliveredListOrders}
                                type='delivered'
                                user={user}
                                loading={loading}
                                onRefresh={onRefresh}/>
                        </View>
                    )}

                    {activeTab === 'history' && (
                        <View style={commonStyles.pickUpList}>
                            <DriverHistory/>
                        </View>
                    )}
                </View>

                <ChangeBaseModal
                    visible={baseModalVisible}
                    loading={loadingVisible}
                    data={baseData}
                    onCloseModal={() => {
                        _setBaseModalVisible(false);
                    }}
                    onSave={(data) => {
                        _driverUpdateBase(data);
                    }}
                />
            </SafeAreaView>
        </KeyboardAvoidingComponent>
    );
};

DriverScreen.propTypes = {
    navigation: PropTypes.object.isRequired,
    _getDriverList: PropTypes.func,
    _setLoadingVisible: PropTypes.func,
    driverList: PropTypes.array,
    loadingVisible: PropTypes.bool,
    deliveredOrders: PropTypes.array,
    _getOrdersDelivered: PropTypes.func,
    _getDriverDelivered: PropTypes.func,
    user: propTypes.object.isRequired,
};

export default connect(mapStateToProps, mapDispatchToProps)(DriverScreen);
