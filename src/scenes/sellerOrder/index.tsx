import React, { useEffect, useRef } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import moment from 'moment';
import { View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import { AntDesign } from '@expo/vector-icons';
import LocalizationContext from '../../context/LocalizationContext';
import { getSellerList as selectSellerList } from '../../selectors';

import {useStyle} from './style';
import { useCommonStyle } from '../../styles';
import { Colors } from '../../styles';

import { setLoadingVisible } from '../../actions/common';
import { getSellerList } from '../../actions/seller';

import KeyboardAvoidingComponent from '../../components/KeyboardAvoidingComponent';
import ListView from './components/ListView';

const mapStateToProps = (state) => {
  return {
    sellerList: selectSellerList(state),
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    _getSellerList: (value) => dispatch(getSellerList(value)),
    _setLoadingVisible: (value) => dispatch(setLoadingVisible(value)),
  };
};

const SellerOrderScreen = ({
  navigation,
  _getSellerList,
  sellerList,
  _setLoadingVisible,
}) => {
  const {common} = useCommonStyle();
  const {styles} = useStyle();
  const { t } = React.useContext(LocalizationContext);
  const isMountedRef = useRef(null);

  useEffect(() => {
    isMountedRef.current = true;
    const unsubscribe = navigation.addListener('focus', () => {
      if (isMountedRef.current) _getSellerList();
    });
    return () => {
      isMountedRef.current = false;
      unsubscribe();
    };
  }, [navigation]);

  const onRefresh = () => _getSellerList({ loading: false });

  return (
    <KeyboardAvoidingComponent>
      <SafeAreaView style={styles.container}>
        <View style={common.header}>
          <Text style={styles.headerTitle}>{t('seller.title')}</Text>
          <TouchableOpacity
            style={styles.changeView}
            onPress={() => {
              navigation.navigate('SellerCreateOrderScreen', {
                mode: 'create',
              });
            }}
          >
            <AntDesign
              name='pluscircle'
              size={34}
              color={Colors.primaryAccent}
            />
          </TouchableOpacity>
        </View>
        <ListView orderList={sellerList} onRefresh={onRefresh} />
      </SafeAreaView>
    </KeyboardAvoidingComponent>
  );
};

SellerOrderScreen.propTypes = {
  navigation: PropTypes.object.isRequired,
  _getSellerList: PropTypes.func,
  _setLoadingVisible: PropTypes.func,
  sellerList: PropTypes.array,
};

export default connect(mapStateToProps, mapDispatchToProps)(SellerOrderScreen);
