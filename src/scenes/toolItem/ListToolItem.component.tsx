import React, { useEffect, useRef, useState } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { View, Text, TouchableOpacity } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

import LocalizationContext from '../../context/LocalizationContext';

import {useStyle} from './style';
import { Colors } from '../../styles';
import { ProductProps } from '../../types';

import { getCart, getSearchResult } from '../../selectors';
import { searchStocks, setCurStockScreen } from '../../actions/search';
import { setScanCodeVisible, setScanCodeData } from '../../actions/common';
import TextField from "../../components/TextField";

const mapStateToProps = (state: any) => {
  return {
    scanCodeData: state.common.scanCodeData,
    scannedData: state.common.scannedData,
    searchResult: getSearchResult(state),
    cartItems: getCart(state),
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    _searchStocks: (value: any) => dispatch(searchStocks(value)),
    _setScanCodeVisible: (value: any) => dispatch(setScanCodeVisible(value)),
    _setScanCodeData: (value: any) => dispatch(setScanCodeData(value)),
    _setCurStockScreen: (value: any) => dispatch(setCurStockScreen(value)),
  };
};

const ToolItemScreen = ({
  navigation,
  route,
  _searchStocks,
  _setScanCodeVisible,
  scannedData,
  scanCodeData,
  _setScanCodeData,
  searchResult,
  _setCurStockScreen,
  cartItems,
  product,
  activeTab,
  onSetMinutes,
}: {
  navigation: any;
  route: any;
  _searchStocks: any;
  _setScanCodeVisible: any;
  scannedData: any;
  scanCodeData: any;
  _setScanCodeData: any;
  searchResult: any;
  _setCurStockScreen: any;
  cartItems: ProductProps[];
  product: ProductProps;
  activeTab: any;
  onSetMinutes: any;
}) => {
  const { styles } = useStyle();
  const { t } = React.useContext(LocalizationContext);
  const isMountedRef = useRef(false);
  const [cleaningTime, setCleaningTime] = useState('');
  const [item, setItem] = useState(
    product || {
      id: '',
      type: '',
      name: null,
      code: null,
      positionName: null,
      positionId: null,
      amount: 0,
    },
  );

  // useEffect(() => {
  //   const unsubscribe = navigation.addListener('focus', () => {
  //     if (scannedData !== null) {
  //       _setScanCodeData({ ...scanCodeData, barcode: scannedData });
  //       _setScanCodeVisible(true);
  //     }
  //   });
  //   return unsubscribe;
  // }, [navigation, scannedData]);

  //   useEffect(() => {
  //     isMountedRef.current = true;
  //     if (isMountedRef.current) {
  //       if (route.params && route.params.item) {
  //         setItem(route.params.item);
  //         _setCurStockScreen({
  //           screen: 'ToolItemScreen',
  //           data: route.params.item,
  //         });
  //       }
  //     }
  //     return () => {
  //       isMountedRef.current = false;
  //     };
  //   }, [route]);

  //   useEffect(() => {
  //     isMountedRef.current = true;
  //     if (isMountedRef.current) {
  //       let curItem = searchResult.find((_item) => {
  //         if (_item.id === route.params.item.id) {
  //           return true;
  //         }
  //       });
  //       if (curItem !== undefined) {
  //         setItem(curItem);
  //         _setCurStockScreen({
  //           screen: 'ToolItemScreen',
  //           data: curItem,
  //         });
  //       }
  //     }
  //     return () => {
  //       isMountedRef.current = false;
  //     };
  //   }, [searchResult]);

  useEffect(() => {
    isMountedRef.current = true;
    if (isMountedRef.current) {
      getObjectsList();
    }
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const getObjectsList = () => {
    const formData = new FormData();
    formData.append('type', item.type);
    // @ts-expect-error
    formData.append('id', item.id);
    _searchStocks(formData);
  };

  return (
    <View style={styles.block}>
      <View style={styles.header}>
        <Text style={styles.itemName}>{`${item.code} - ${item.name}`}</Text>
        <Text style={styles.itemObject}>{`${t('common.count')}: ${
          item.amount || 0
        }`}</Text>
        <Text style={styles.itemObject}>{`${t('common.type')}: ${
          item.type || '-'
        }`}</Text>
        <Text style={styles.itemObject}>{`${t('common.object')}: ${
          item.positionName || '-'
        }`}</Text>
      </View>

      <View style={styles.tabs}>
        <TouchableOpacity
          style={styles.headerBtn}
          onPress={() => {
            _setScanCodeVisible(true);
            _setScanCodeData(item);
          }}
        >
          <FontAwesome name='barcode' size={34} color={Colors.darkGray} />
        </TouchableOpacity>
      </View>
      {item.positionId === 1051 && activeTab != 'reserve' && (
          <View style={{...styles.tabs, marginBottom: 0}}>
            <TextField
                multiline={false}
                value={cleaningTime}
                placeholder={t('search_item.cleaning_time')}
                type='number'
                onChange={(value) => {
                  onSetMinutes({id: item.id, value:value});
                  setCleaningTime(value);
                }}
            />
          </View>
      )}
    </View>
  );
};

ToolItemScreen.propTypes = {
  navigation: PropTypes.object,
  route: PropTypes.object,
  _searchStocks: PropTypes.func,
};

export default connect(mapStateToProps, mapDispatchToProps)(ToolItemScreen);
