import React, {useState, useEffect, useRef, useCallback} from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import {View, Text, FlatList, RefreshControl} from 'react-native';
import moment from 'moment';
import { Calendar, LocaleConfig } from 'react-native-calendars';

import { setLoadingVisible } from '../../../actions/common';
import * as NavigationService from '../../../services/NavigationService';
import OrderListItem from '../../../components/OrderListItem.component';

import LocalizationContext from '../../../context/LocalizationContext';
import {orderListStyle} from '../style';
import { Colors } from '../../../styles';
import Tabs from '../../../components/Tabs.component';
import {getOrderList, getOrdersDelivered} from '../../../actions/order';
import { getDeliveredOrders } from '../../../selectors';
import { ScrollView } from 'react-native-gesture-handler';

LocaleConfig.locales['en'] = {
  monthNames: [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ],
  monthNamesShort: [
    'Jan.',
    'Feb.',
    'Mar.',
    'Apr.',
    'May.',
    'Jun.',
    'Jul.',
    'Aug.',
    'Sep.',
    'Oct.',
    'Nov.',
    'Dec.',
  ],
  dayNames: [
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
    'Sunday',
  ],
  dayNamesShort: ['Sun.', 'Mon.', 'Tue.', 'Wed.', 'Thu.', 'Fri.', 'Sat.'],
};

LocaleConfig.locales['sv'] = {
  monthNames: [
    'Januari',
    'Februari',
    'Mars',
    'April',
    'Maj',
    'Juni',
    'Juli',
    'Augusti',
    'September',
    'Oktober',
    'November',
    'December',
  ],
  monthNamesShort: [
    'Jan.',
    'Febr.',
    'Mars.',
    'April.',
    'Maj.',
    'Juni.',
    'Juli.',
    'Aug.',
    'Sept.',
    'Okt.',
    'Nov.',
    'Dec.',
  ],
  dayNames: [
    'Söndag',
    'Måndag',
    'Tisdag',
    'Onsdag',
    'Torsdag',
    'Fredag',
    'Lördag',
  ],
  dayNamesShort: ['Sön.', 'Mån.', 'Tis.', 'Ons.', 'Tors.', 'Fre.', 'Lör.'],
};

const mapDispatchToProps = (dispatch) => {
  return {
    _setLoadingVisible: (value) => dispatch(setLoadingVisible(value)),
    _getOrdersDelivered: (value) => dispatch(getOrdersDelivered(value)),
    _getOrderList: (value) => dispatch(getOrderList(value)),
  };
};

const mapStateToProps = (state) => {
  return {
    deliveredOrders: getDeliveredOrders(state),
  };
};

const CalendarView = ({
  orderList,
  _setLoadingVisible,
  deliveredOrders,
  _getOrdersDelivered,
                        _getOrderList,
}) => {
  const { t, locale } = React.useContext(LocalizationContext);
  const { styles } = orderListStyle();
  const isMountedRef = useRef(null);
  const [orders, setOrders] = useState([]);
  const [currentDayBookings, setCurrentDayBookings] = useState([]);
  const [customDatesStyles, setCustomDatesStyles] = useState({});
  const [activeDay, setActiveDay] = useState(new Date());
  const [restOrder, setRestOrder] = useState([]);
  const [activeTab, setActiveTab] = useState('plock');
  const [loading, setLoading] = useState(false);

  const tabs = [
    {
      title: 'orders.plock',
      value: 'plock',
    },
    {
      title: 'orders.ready',
      value: 'ready',
    },
    {
      title: 'orders.restorder',
      value: 'restorder',
    },
    {
      title: 'orders.return',
      value: 'return',
    },
  ];

  LocaleConfig.defaultLocale = locale;

  useEffect(() => {
    isMountedRef.current = true;
    _setLoadingVisible(true);

    if (isMountedRef.current) {
      if (orderList && orderList.length > 0) {
        setOrders(orderList);

        changeCalendarStyle(activeDay);
        _setLoadingVisible(false);
      }
    }
    return () => {
      isMountedRef.current = false;
    };
  }, [orderList]);

  useEffect(() => {
    isMountedRef.current = true;
    if (isMountedRef.current) {
      let _currentDayBookings = orders
        .filter((order) => moment(order.date).isSame(activeDay, 'day'))
        .filter((item) => {
          if (activeTab === 'plock' && item.status === 1 && item.restorder === 0 && item.type !== 2) return true;

          if (activeTab === 'ready' && item.status === 2 && item.restorder === 0 && item.type !== 2) return true;

          if (activeTab === 'return' && item.status === 6 && item.restorder === 0 && item.type === 2) return true;

          if (activeTab === 'restorder' && item.restorder > 0 && item.type !== 2) return true;

          return false;
        });

      setCurrentDayBookings(_currentDayBookings);
      if (_currentDayBookings) _setLoadingVisible(false);
      setLoading(false);
    }

    return () => {
      isMountedRef.current = false;
    };
  }, [orderList, activeDay, activeTab]);

  const changeCalendarStyle = (_activeDay) => {
    let _orders = orderList.filter((item) => {
      return item.status === 1 || item.status === 6;
    });

    let _customDatesStyles = {};

    _orders.forEach((item) => {
      let _date = moment(item.date).format('YYYY-MM-DD');
      _customDatesStyles[_date] = {
        selected: true,
        marked: false,
        selectedColor: Colors.green,
        selectedTextColor: Colors.black,
      };
    });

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

  const onRefresh = useCallback(async () => {
    setLoading(true);
    try {
      _getOrderList({loading: false});
    } catch (error) {
      console.error(error);
    }
  }, []);

  // 4 delivered
  return (
    <ScrollView bounces={false}>
      <View style={styles.contentCalendarWrapper}>
            <View style={styles.calendarWrapper}>
              <Calendar
                key={locale}
                markedDates={customDatesStyles}
                firstDay={1}
                onDayPress={(day) => {
                  // @ts-expect-error
                  day.dateString === activeDay
                    ? _setLoadingVisible(false)
                    : _setLoadingVisible(true);
                  // @ts-expect-error
                  setActiveDay(day.dateString);
                  changeCalendarStyle(day.dateString);
                }}
              />
            </View>

            <Tabs tabs={tabs} activeTab={activeTab} onSelect={setActiveTab} />

            <FlatList
              data={currentDayBookings}
              ListEmptyComponent={
                <View style={styles.mh20}>
                  <Text style={styles.noResult}>{t('common.no_orders')}</Text>
                </View>
              }
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => (
                <OrderListItem
                  item={item}
                  onPress={() => {
                    if(item.status === 6) {
                      NavigationService.navigate('OrderReturnScreen', {
                        order: item,
                      });
                    }
                    else {
                      NavigationService.navigate('OrderItemScreen', {
                        order: item,
                      });
                    }
                  }}
                />
              )}
              refreshControl={
                <RefreshControl refreshing={loading} onRefresh={onRefresh} />
              }
            />
      </View>
    </ScrollView>
  );
};

CalendarView.propTypes = {
  orderList: PropTypes.array,
  _setLoadingVisible: PropTypes.func,
  deliveredOrders: PropTypes.array,
  _getOrdersDelivered: PropTypes.func,
  _getOrderList: PropTypes.func,
};

export default connect(mapStateToProps, mapDispatchToProps)(CalendarView);
