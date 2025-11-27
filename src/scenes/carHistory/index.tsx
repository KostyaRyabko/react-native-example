import React, { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import {View, Text, SafeAreaView, FlatList, TouchableOpacity} from 'react-native';

import { setLoadingVisible } from '../../actions/common';
import {driverHistory, getHistory} from "../../actions/car";

import * as NavigationService from './../../services/NavigationService';
import LocalizationContext from './../../context/LocalizationContext';
import {useStyle} from './style';
import {Colors} from './../../styles';
import moment from 'moment';
import {Calendar} from "react-native-calendars";
import {Entypo} from "@expo/vector-icons";
import {driverStyle} from "../driver/style";
import { ScrollView } from 'react-native-gesture-handler';

const mapStateToProps = (state) => {
    return {
        loadingVisible: state.common.loadingVisible,
        driverListHistory: state.car.history,
    };
};

const mapDispatchToProps = (dispatch) => {
    return {
        _driverHistory: (value) => dispatch(getHistory(value)),
        _setLoadingVisible: (value) => dispatch(setLoadingVisible(value)),
    };
};

const CarHistory = ({
    navigation,
    route,
    _driverHistory,
    driverListHistory,
}) => {
    const { t, locale } = React.useContext(LocalizationContext);
    const isMountedRef = useRef(null);
    const [markedDates, setMarkedDates] = useState({});
    const [isStartDatePicked, setIsStartDatePicked] = useState(false);
    const [startDate, setStartDate] = useState('');
    const [carId, setCarId] = useState(null);
    const { commonStyles, selectStyles } = driverStyle();
    const { styles } = useStyle();

    useEffect(() => {
        isMountedRef.current = true;
        if (isMountedRef.current) {
            if (route.params && route.params.car) {
                setCarId(route.params.car);
                initCalendar();
                const _startDate = moment().subtract(7, 'days').calendar();
                getCarHistory(_startDate, moment().format('YYYY-MM-DD'), route.params.car);
            }
        }
        return () => {
            isMountedRef.current = false;
        };
    }, [route]);

    const initCalendar = () => {
        const _startDate = moment().subtract(7, 'days').calendar();
        markedDates[startDate] = {
            startingDay: true,
            color: Colors.primary,
            textColor: Colors.white
        };
        const range = moment().diff(_startDate, 'days');
        const tmpStart = moment(_startDate);
        let _markedDates = markedDates;
        for (let i = 0; i < range; i++) {
            const tmpDate = tmpStart.add(1, 'day').format('YYYY-MM-DD');
            if (i < range)
                _markedDates[tmpDate] = { color: Colors.primary };
        }
        _markedDates[moment().format('YYYY-MM-DD')] = {
            endingDay: true,
            color: Colors.primary,
            textColor: Colors.white
        };
        setMarkedDates({ ..._markedDates });
    };
    const getCarHistory = (_startDate, _endDate, car) => {
        const formData = new FormData();
        formData.append("carIds", car);
        formData.append("fromDate", _startDate);
        formData.append("toDate", _endDate);
        _driverHistory(formData);
    };

    const changeCalendarStyle = (day) => {
        if (isStartDatePicked === false) {
            let markedDates = {}
            markedDates[day.dateString] = {
                startingDay: true,
                color: Colors.primary,
                textColor: Colors.white
            };
            setMarkedDates(markedDates);
            setIsStartDatePicked(true);
            setStartDate(day.dateString);
        } else {
            let _markedDates = markedDates;
            const _startDate = moment(startDate);
            const range = moment(day.dateString).diff(_startDate, 'days')
            if (range > 0) {
                for (let i = 0; i < range; i++) {
                    const tmpDate = _startDate.add(1, 'day').format('YYYY-MM-DD');
                    if (i < range)
                        _markedDates[tmpDate] = { color: Colors.primary };
                }
                _markedDates[day.dateString] = {
                    endingDay: true,
                    color: Colors.primary,
                    textColor: Colors.white
                };
                setMarkedDates({ ..._markedDates });
                setIsStartDatePicked(false);
                getCarHistory(startDate, day.dateString, carId);
            } else alert(t("car.errorSelectDate"));
        }
    }

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.headerNav}>
                <TouchableOpacity
                    style={styles.headerBtn}
                    onPress={() => navigation.goBack()}
                >
                    <Entypo
                        name='chevron-thin-left'
                        size={34}
                        color={Colors.primary}
                    />
                </TouchableOpacity>
                <Text style={styles.headerId}>{t('common.history')}</Text>
                <View
                    style={{
                        ...commonStyles.itemPositionsWrapper,
                        backgroundColor: "transparent",
                    }}
                >
                    <Text style={commonStyles.itemPositions}/>
                </View>
            </View>
            <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
                <View style={styles.contentWrapper}>
                <View style={styles.calendarWrapper}>
                    <Calendar
                        key={locale}
                        firstDay={1}
                        markingType={'period'}
                        markedDates={markedDates}
                        onDayPress={changeCalendarStyle}
                    />
                </View>
                <FlatList
                    bounces={false}
                    data={driverListHistory}
                    ListEmptyComponent={
                        <View style={styles.mh20}>
                            <Text style={styles.noResult}>{t('common.no_cars')}</Text>
                        </View>
                    }
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => {
                        return (
                            <View
                                key={item.id}
                            >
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
            </View>
            </ScrollView>
            
        </SafeAreaView>
    );
};

CarHistory.propTypes = {
    navigation: PropTypes.object.isRequired,
    route: PropTypes.object.isRequired,
    carList: PropTypes.array,
    driverListHistory: PropTypes.array,
    _setLoadingVisible: PropTypes.func,
    _driverHistory: PropTypes.func,
    loadingVisible: PropTypes.bool,
};

export default connect(mapStateToProps, mapDispatchToProps)(CarHistory);
