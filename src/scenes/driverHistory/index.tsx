import React, {useEffect, useMemo, useRef, useState} from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import {View, Text, SafeAreaView, FlatList, Platform, Dimensions} from 'react-native';

import { setLoadingVisible } from '../../actions/common';
import { driverHistory, getCarDriverList, getHistory } from "../../actions/car";
import {getDriverOrders, setDriverOrders} from "../../actions/driver";

import * as NavigationService from './../../services/NavigationService';
import LocalizationContext from './../../context/LocalizationContext';
import {useStyle} from './style';
import {Colors} from './../../styles';
import moment from 'moment';
import {Calendar} from "react-native-calendars";
import Tabs from "../../components/Tabs.component";
import ListView from "../driver/components/ListView";
import SortableListView from "../driver/components/SortableListView";
import SelectField from "../../components/SelectField";
import {orderStyle} from "../orderItem/style";
import {FontAwesome} from "@expo/vector-icons";
import { ScrollView } from 'react-native-gesture-handler';


const mapStateToProps = (state) => {
    return {
        loadingVisible: state.common.loadingVisible,
        driverListHistory: state.car.driverHistory,
        driverList: state.car.driverList,
        user: state.auth.user,
        driverOrders: state.driver.driverOrders,
    };
};

const mapDispatchToProps = (dispatch) => {
    return {
        _driverHistory: (value) => dispatch(driverHistory(value)),
        _getHistory: (value) => dispatch(getHistory(value)),
        _setLoadingVisible: (value) => dispatch(setLoadingVisible(value)),
        _getDriverOrders: (value) => dispatch(getDriverOrders(value)),
        _getCarDriverList: () => dispatch(getCarDriverList()),
    };
};

const DriverHistory = ({
    _driverHistory,
    _getHistory,
    _getCarDriverList,
    _getDriverOrders,
    driverListHistory,
    driverList,
    driverOrders,
    user,
}) => {
    const {styles} = useStyle();
    const {selectStyles} = orderStyle();
    const { t, locale } = React.useContext(LocalizationContext);
    const isMountedRef = useRef(null);
    const [customDatesStyles, setCustomDatesStyles] = useState({});
    const [activeDay, setActiveDay] = useState(moment().format('YYYY-MM-DD'));
    const [selectDriver, setSelectDriver] = useState(null);
    const [activeTab, setActiveTab] = useState('orders');

    const tabs = [
        {
            title: 'driver.orders',
            value: 'orders',
        },
        {
            title: 'driver.log',
            value: 'log',
        },
    ];

    useEffect(() => {
        isMountedRef.current = true;
        if (isMountedRef.current) {
            getCarHistory(moment().format('YYYY-MM-DD'), user.id);
            _getCarDriverList();
            setSelectDriver(user.id);
        }
        return () => {
            isMountedRef.current = false;
        };
    }, []);

    const changeCalendarStyle = (_activeDay) => {
        let _customDatesStyles = {};

        let today = new Date();
        let todayDate = moment(today).format('YYYY-MM-DD');
        if (!_customDatesStyles[todayDate]) {
            _customDatesStyles[todayDate] = {
                selected: true,
                marked: false,
                selectedColor: Colors.lineBg,
                selectedTextColor: Colors.black,
            };
        }

        let _activeDate = moment(_activeDay).format('YYYY-MM-DD');
        _customDatesStyles[_activeDate] = {
            selected: true,
            marked: false,
            selectedColor: Colors.primary,
            selectedTextColor: Colors.white,
        };

        setCustomDatesStyles(_customDatesStyles);
    };
    const parseSelectData = (data) => {
        const parseData = [];
        data.forEach((item) => parseData.push({label: item.name, value: item.id}));
        return parseData;
    };
    const changeDriverWithPlatform = (data) => {
        setSelectDriver(data);
        if (Platform.OS === "android") carChangeDriver(data);
    };
    const carChangeDriver = (driverId) => {
        const id = Platform.OS === "ios" ? selectDriver : driverId;
        getCarHistory(activeDay, id);
    };
    const getCarHistory = (day, id) => {
        const formData = new FormData();
        formData.append("driverId", id);
        formData.append("date", day);
        if (day && id) {
            _driverHistory(formData);
            _getDriverOrders(formData);
        }
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
                <View style={styles.contentWrapper}>
                <View style={styles.calendarWrapper}>
                    <Calendar
                        key={locale}
                        firstDay={1}
                        markedDates={customDatesStyles}
                        onDayPress={(day) => {
                            setActiveDay(day.dateString);
                            changeCalendarStyle(day.dateString);
                            getCarHistory(day.dateString, selectDriver);
                        }}
                    />
                </View>
                {user?.is_superadmin && (
                    <SelectField
                        style={selectStyles}
                        value={selectDriver}
                        onChange={(value) => changeDriverWithPlatform(value)}
                        onDone={carChangeDriver}
                        items={parseSelectData(driverList)}
                        placeholder={{
                            label:
                                driverList.length === 0
                                    ? t('car.driversIsEmpty')
                                    : t('car.selectDriver'),
                            color: Colors.placeholderText,
                        }}
                        icon={
                            <View style={styles.listIcon}>
                                <FontAwesome
                                    name='list'
                                    size={22}
                                    color={Colors.darkGray}
                                />
                            </View>
                        }
                    />
                )}
                <Tabs tabs={tabs} activeTab={activeTab} onSelect={setActiveTab} />
                {activeTab === 'orders' ? (
                    <View style={{ ...styles.pickUpList, flex: 1 }}>
                        <ListView orderList={driverOrders} type='delivered' user={user} />
                    </View>
                ) : (
                    <FlatList
                        bounces={false}
                        data={driverListHistory}
                        ListEmptyComponent={
                            <View style={styles.mh20}>
                                <Text style={styles.noResult}>{t('common.no_logs')}</Text>
                            </View>
                        }
                        keyExtractor={(item) => item.id}
                        renderItem={({ item }) => {
                            return (
                                <View key={item.id}>
                                    <View style={styles.itemRow}>
                                        <View style={styles.itemIdWrapper}>
                                            <Text style={styles.itemId}>{moment(item.date).format("DD.MM")}</Text>
                                        </View>
                                        <View style={styles.itemIdWrapper}>
                                            <Text style={styles.itemId}>{moment(item.date).format("HH:mm")}</Text>
                                        </View>
                                        <View style={styles.itemIdWrapper}>
                                            <Text style={styles.message}>{item.message}</Text>
                                        </View>
                                        <View style={styles.itemUserWrapper}>
                                            <Text style={styles.user}>{item.user.name}</Text>
                                        </View>
                                    </View>
                                </View>
                            );
                        }}
                    />
                )}
            </View>
            </ScrollView>
            
        </SafeAreaView>
    );
};

DriverHistory.propTypes = {
    carList: PropTypes.array,
    user: PropTypes.object,
    driverListHistory: PropTypes.array,
    driverList: PropTypes.array,
    driverOrders: PropTypes.array,
    _setLoadingVisible: PropTypes.func,
    _driverHistory: PropTypes.func,
    _getHistory: PropTypes.func,
    _getCarDriverList: PropTypes.func,
    _getDriverOrders: PropTypes.func,
    loadingVisible: PropTypes.bool,
};

export default connect(mapStateToProps, mapDispatchToProps)(DriverHistory);
