import React, { useEffect, useRef, useState } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import {
  SafeAreaView,
  View,
  Text,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';

import LocalizationContext from '../../context/LocalizationContext';

import {useStyle} from './style';
import { Colors } from '../../styles';

import KeyboardAvoidingComponent from '../../components/KeyboardAvoidingComponent';
import StockTab from './components/StockTab';
import MoveTab from './components/MoveTab';

import { searchStocks, setCurStockScreen } from '../../actions/search';
import { itemAction } from '../../actions/action';
import { setScanCodeVisible, setScanCodeData } from '../../actions/common';
import { ScrollView } from 'react-native-gesture-handler';


const mapStateToProps = (state: any) => {
  return {
    stocks: state.search.stocks,
    scanCodeData: state.common.scanCodeData,
    scannedData: state.common.scannedData,
    searchResult: state.search.searchResult,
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
}) => {
  const {styles} = useStyle();
  const { t } = React.useContext(LocalizationContext);
  const isMountedRef = useRef(false);
  const [activeTab, setActiveTab] = useState('stock');
  const [item, setItem] = useState({
    id: '',
    type: '',
    name: null,
    code: null,
    positionName: null,
    onStock: null,
  });

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      isMountedRef.current = true;
      if (isMountedRef.current) {
        if (scannedData !== null) {
          _setScanCodeData({ ...scanCodeData, barcode: scannedData });
          _setScanCodeVisible(true);
        }
      }
    });
    return () => {
      isMountedRef.current = false;
      unsubscribe();
    };
  }, [navigation, scannedData]);

  useEffect(() => {
    isMountedRef.current = true;
    if (isMountedRef.current) {
      if (route.params && route.params.item) {
        setItem(route.params.item);
        _setCurStockScreen({
          screen: 'MatLoanItemScreen',
          data: route.params.item,
        });
      }
    }
    return () => {
      isMountedRef.current = false;
    };
  }, [route]);

  useEffect(() => {
    isMountedRef.current = true;
    if (isMountedRef.current) {
      let curItem = searchResult.find((_item) => {
        if (_item.id === route.params.item.id) {
          return true;
        }
      });
      if (curItem !== undefined) {
        setItem(curItem);
        _setCurStockScreen({
          screen: 'MatLoanItemScreen',
          data: curItem,
        });
      }
    }
    return () => {
      isMountedRef.current = false;
    };
  }, [searchResult]);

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
    <KeyboardAvoidingComponent>
      <SafeAreaView style={styles.containerWrapper}>
        <View style={styles.container}>
          <View style={styles.headerNav}>
            <TouchableOpacity
              style={styles.headerBtn}
              onPress={() => {
                navigation.navigate('SearchItemScreen');
              }}
            >
              <FontAwesome
                name='arrow-left'
                size={34}
                color={Colors.darkGray}
              />
            </TouchableOpacity>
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

          {item.code !== null && (
            <ScrollView bounces={false}>
              <View style={styles.header}>
                <Text
                  style={styles.itemName}
                >{`${item.code} - ${item.name}`}</Text>
                <Text style={styles.itemObject}>
                  {t('search_item.lager')}: {item.onStock} {t('search_item.st')}
                </Text>
              </View>

              <View style={styles.tabs}>
                <TouchableOpacity
                  style={[
                    styles.tab,
                    activeTab === 'stock' ? styles.tabActive : {},
                  ]}
                  onPress={() => {
                    setActiveTab('stock');
                  }}
                >
                  <Text style={styles.tabText}>{t('search_item.stock')}</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[
                    styles.tab,
                    activeTab === 'move' ? styles.tabActive : {},
                  ]}
                  onPress={() => {
                    setActiveTab('move');
                  }}
                >
                  <Text style={styles.tabText}>{t('search_item.move')}</Text>
                </TouchableOpacity>
              </View>
              {/* @ts-ignore */}
              {activeTab === 'stock' && <StockTab item={item} />}
              {/* @ts-ignore */}
              {activeTab === 'move' && <MoveTab item={item} />}
            </ScrollView>
          )}

          {item.code === null && (
            <View>
              <Text>{t('common.loading')}...</Text>
            </View>
          )}
        </View>
      </SafeAreaView>
    </KeyboardAvoidingComponent>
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
