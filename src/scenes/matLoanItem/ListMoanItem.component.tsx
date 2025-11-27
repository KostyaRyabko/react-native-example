import React, { useEffect, useRef, useState } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { View, Text, TouchableOpacity } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

import LocalizationContext from '../../context/LocalizationContext';

import {useStyle} from './style';
import { Colors } from '../../styles';

import { getSearchResult } from '../../selectors';

import { searchStocks, setCurStockScreen } from '../../actions/search';
import { itemAction } from '../../actions/action';
import { setScanCodeVisible, setScanCodeData } from '../../actions/common';

const mapStateToProps = (state: any) => {
  return {
    stocks: state.search.stocks,
    scanCodeData: state.common.scanCodeData,
    scannedData: state.common.scannedData,
    searchResult: getSearchResult(state),
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    _searchStocks: (value: any) => dispatch(searchStocks(value)),
    _itemAction: (value: any) => dispatch(itemAction(value)),
    _setScanCodeVisible: (value: any) => dispatch(setScanCodeVisible(value)),
    _setScanCodeData: (value: any) => dispatch(setScanCodeData(value)),
    _setCurStockScreen: (value: any) => dispatch(setCurStockScreen(value)),
  };
};

const MatLoanItemScreen = ({
  navigation,
  route,
  _searchStocks,
  stocks,
  _itemAction,
  _setScanCodeVisible,
  scannedData,
  scanCodeData,
  _setScanCodeData,
  searchResult,
  _setCurStockScreen,
  product,
}: {
  navigation: any;
  route: any;
  _searchStocks: any;
  stocks: any;
  _itemAction: any;
  _setScanCodeVisible: any;
  scannedData: any;
  scanCodeData: any;
  _setScanCodeData: any;
  searchResult: any;
  _setCurStockScreen: any;
  product: any;
}) => {
  const {styles} = useStyle();
  const { t } = React.useContext(LocalizationContext);
  const isMountedRef = useRef(false);
  const [item, setItem] = useState(
    product || {
      id: '',
      type: '',
      name: null,
      code: null,
      positionName: null,
      onStock: null,
      amount: 0,
    },
  );

  // useEffect(() => {
  //   const unsubscribe = navigation.addListener('focus', () => {
  //     isMountedRef.current = true;
  //     if (isMountedRef.current) {
  //       if (scannedData !== null) {
  //         _setScanCodeData({ ...scanCodeData, barcode: scannedData });
  //         _setScanCodeVisible(true);
  //       }
  //     }
  //   });
  //   return () => {
  //     isMountedRef.current = false;
  //     unsubscribe();
  //   };
  // }, [navigation, scannedData]);

  // useEffect(() => {
  //   isMountedRef.current = true;
  //   if (isMountedRef.current) {
  //     if (route.params && route.params.item) {
  //       setItem(route.params.item);
  //       _setCurStockScreen({
  //         screen: 'MatLoanItemScreen',
  //         data: route.params.item,
  //       });
  //     }
  //   }
  //   return () => {
  //     isMountedRef.current = false;
  //   };
  // }, [route]);

  // useEffect(() => {
  //   isMountedRef.current = true;
  //   if (isMountedRef.current) {
  //     let curItem = searchResult.find((_item) => {
  //       if (_item.id === route.params.item.id) {
  //         return true;
  //       }
  //     });
  //     if (curItem !== undefined) {
  //       setItem(curItem);
  //       _setCurStockScreen({
  //         screen: 'MatLoanItemScreen',
  //         data: curItem,
  //       });
  //     }
  //   }
  //   return () => {
  //     isMountedRef.current = false;
  //   };
  // }, [searchResult]);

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
        <Text style={styles.itemObject}>
          {t('search_item.lager')}: {item.onStock} {t('search_item.st')}
        </Text>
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
    </View>
  );
};

MatLoanItemScreen.propTypes = {
  navigation: PropTypes.object,
  route: PropTypes.object,
  _searchStocks: PropTypes.func,
  stocks: PropTypes.array,
  _itemAction: PropTypes.func,
};

export default connect(mapStateToProps, mapDispatchToProps)(MatLoanItemScreen);
