import React, { useState, useEffect, useRef } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import { FontAwesome, Entypo } from '@expo/vector-icons';

import LocalizationContext from '../../context/LocalizationContext';
import { Colors, useCommonStyle } from '../../styles';
import { storeData, getData } from '../../services/localStorage';

import { setLoadingVisible } from '../../actions/common';
import { getTransfersList, getClothesList } from '../../actions/clothes';

import KeyboardAvoidingComponent from '../../components/KeyboardAvoidingComponent';
import CalendarView from './components/CalendarView';
import ListView from './components/ListView';
import {orderListStyle} from "../orderList/style";

const mapStateToProps = (state) => {
  return {
    orderList: state.order.orderList,
    transfersList: state.clothes.transfersList,
    clothesList: state.clothes.clothesList,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    _getTransfersList: (value) => dispatch(getTransfersList(value)),
    _getClothesList: (value) => dispatch(getClothesList(value)),
    _setLoadingVisible: (value) => dispatch(setLoadingVisible(value)),
  };
};

const ClothesListScreen = ({
  navigation,
  _getOrderList,
  _getTransfersList,
  _getClothesList,
  orderList,
  transfersList,
  clothesList,
  user,
  _setLoadingVisible,
}) => {
  const { styles } = orderListStyle();
  const {common} = useCommonStyle();
  const { t } = React.useContext(LocalizationContext);
  const isMountedRef = useRef(null);
  const [isCalendarView, setIsCalendarView] = useState<boolean>();
  const [status, setStatus] = useState('11');

  useEffect(() => {
    getData('isCalendar').then((isCalendar) =>
      setIsCalendarView(isCalendar === 'true'),
    );
  }, []);

  useEffect(() => {
    isMountedRef.current = true;
    const unsubscribe = navigation.addListener('focus', () => {
      if (isMountedRef.current) {
        _getTransfersList();
        _getClothesList();
      }
    });
    return () => {
      isMountedRef.current = false;
      unsubscribe();
    };
  }, [navigation]);

  const filterByDate = (a, b) => Date.parse(b.created_at) - Date.parse(a.created_at);

  const _transfersList = transfersList.sort(filterByDate);
  const _clothesList = clothesList.sort(filterByDate);

  return (
    <KeyboardAvoidingComponent>
      <SafeAreaView style={styles.container}>
        <View style={{...common.header, borderBottomColor: 'transparent'}}>
          <Text style={styles.headerTitle}>{t('clothes.title')}</Text>
        </View>

        <ListView transfersList={[..._transfersList]} clothesList={[..._clothesList]} />
      </SafeAreaView>
    </KeyboardAvoidingComponent>
  );
};

ClothesListScreen.propTypes = {
  navigation: PropTypes.object.isRequired,
  _getTransfersList: PropTypes.func,
  _getClothesList: PropTypes.func,
  _setLoadingVisible: PropTypes.func,
  transfersList: PropTypes.array,
  user: PropTypes.object,
};

export default connect(mapStateToProps, mapDispatchToProps)(ClothesListScreen);
