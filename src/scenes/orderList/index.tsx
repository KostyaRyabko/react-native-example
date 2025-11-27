import React, { useState, useEffect, useRef } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import { FontAwesome, MaterialCommunityIcons } from '@expo/vector-icons';

import LocalizationContext from '../../context/LocalizationContext';
import {orderListStyle} from './style';
import { Colors, useCommonStyle } from '../../styles';
import { storeData, getData } from '../../services/localStorage';

import { setLoadingVisible } from '../../actions/common';
import { getOrderList } from '../../actions/order';

import KeyboardAvoidingComponent from '../../components/KeyboardAvoidingComponent';
import CalendarView from './components/CalendarView';
import ListView from './components/ListView';

const mapStateToProps = (state) => {
  return {
    orderList: state.order.orderList,

  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    _getOrderList: () => dispatch(getOrderList()),
    _setLoadingVisible: (value) => dispatch(setLoadingVisible(value)),
  };
};

const OrderListScreen = ({
  navigation,
  _getOrderList,
  orderList,
  user,
  _setLoadingVisible,
}) => {
  const { styles } = orderListStyle();
  const {common} = useCommonStyle();
  const { t } = React.useContext(LocalizationContext);
  const isMountedRef = useRef(null);
  const [isCalendarView, setIsCalendarView] = useState<boolean>();

  useEffect(() => {
    getData('isCalendar').then((isCalendar) =>
      setIsCalendarView(isCalendar === 'true'),
    );
  }, []);

  useEffect(() => {
    isMountedRef.current = true;
    const unsubscribe = navigation.addListener('focus', () => {
      if (isMountedRef.current) {
        _getOrderList();
      }
    });
    return () => {
      isMountedRef.current = false;
      unsubscribe();
    };
  }, [navigation]);

  const filterByDate = (a, b) => Date.parse(b.date) - Date.parse(a.date);

  const _orderList = orderList.sort(filterByDate);

  return (
    <KeyboardAvoidingComponent>
      <SafeAreaView style={styles.container}>
        <View style={common.header}>
          <Text style={styles.headerTitle}>{t('orders.title')}</Text>
          <View style={styles.buttons}>
            <TouchableOpacity
              style={styles.changeView}
              onPress={() => {
                _setLoadingVisible(true);
                storeData('isCalendar', !isCalendarView);
                setIsCalendarView(!isCalendarView);
              }}
            >
              <FontAwesome
                name={isCalendarView ? 'list' : 'calendar'}
                size={30}
                color={Colors.primaryAccent}
              />
            </TouchableOpacity>
          </View>
        </View>

        {isCalendarView && <CalendarView orderList={_orderList} />}

        {!isCalendarView && <ListView orderList={_orderList} />}
      </SafeAreaView>
    </KeyboardAvoidingComponent>
  );
};

OrderListScreen.propTypes = {
  navigation: PropTypes.object.isRequired,
  _getOrderList: PropTypes.func,
  _setLoadingVisible: PropTypes.func,
  orderList: PropTypes.array,
  user: PropTypes.object,
};

export default connect(mapStateToProps, mapDispatchToProps)(OrderListScreen);
