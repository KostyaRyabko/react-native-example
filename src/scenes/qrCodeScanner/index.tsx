import React, { useState, useEffect, useRef } from 'react';
import { connect } from 'react-redux';
import propTypes from 'prop-types';
import {ScrollView, StyleSheet, Text, View, Dimensions} from 'react-native';
import { BarCodeScanner } from 'expo-barcode-scanner';
import { FlatList } from 'react-native-gesture-handler';

import LocalizationContext from '../../context/LocalizationContext';

import Button from '../../components/Button';

import { getCart } from '../../selectors';
import { setAppError, setScannedData } from '../../actions/common';
import {
  searchQrCode,
  setScanCode,
  clearQrCart,
  updateItemAmount,
  searchQrInventCode,
} from '../../actions/search';
import CartItem from './components/CartListItem.component';
import KeyboardAvoidingComponent from '../../components/KeyboardAvoidingComponent';
import { Id } from '../../types';
import { styles } from './qrStyles.styles';
import TextField from "../../components/TextField";

const mapStateToProps = (state: any) => {
  return {
    qrScanResponse: state.search.qrScanResponse,
    curStockScreen: state.search.curStockScreen,
    cartItems: getCart(state),
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    _setScannedData: (value: any) => dispatch(setScannedData(value)),
    _searchQrCode: (value: any) => dispatch(searchQrCode(value)),
    _searchQrInventCode: (value: any) => dispatch(searchQrInventCode(value)),
    _setScanCode: (value: any) => dispatch(setScanCode(value)),
    _clearQrCart: () => dispatch(clearQrCart()),
    _updateItemAmount: (id: Id, value: string) =>
      dispatch(updateItemAmount(id, value)),
    _setAppError: (value: any) => dispatch(setAppError(value)),
  };
};

const {height, width} = Dimensions.get('screen');

const QRCodeScannerScreen = ({
  navigation,
  route,
  _setScannedData,
  _searchQrCode,
  _searchQrInventCode,
  qrScanResponse,
  _setScanCode,
  curStockScreen,
  cartItems,
  _clearQrCart,
  _updateItemAmount,
  _setAppError,
}) => {
  const { t } = React.useContext(LocalizationContext);
  const isMountedRef = useRef(false);
  const [hasPermission, setHasPermission] = useState(null);
  const [scanned, setScanned] = useState(false);
  const [isFocus, setIsFocus] = useState(false);
  const [scanType, setScanType] = useState('search');
  const [search, setSearch] = useState('');

  // ----- PERMISSION REQUEST USEEFFECT
  useEffect(() => {
    (async () => {
      const { status } = await BarCodeScanner.requestPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  useEffect(() => {
    if (scanType === 'invent' && cartItems.length !== 0) {
      const [item] = cartItems;

      if (item.type === 'tool') {
        _setAppError(t('invent.error'));
        _clearQrCart();
      } else {
        navigation.navigate('OrderItemScreenInvent', {
          type: 'invent',
        });
      }
    }
  }, [cartItems, scanType]);

  // ----- TYPE OF RESPONSE FROM SCANNING QRCODE
  useEffect(() => {
    isMountedRef.current = true;
    if (isMountedRef.current) {
      if (qrScanResponse !== null) {
        if (qrScanResponse.type === 'tool') {
          _setScanCode(null);
          // navigation.navigate('ToolItemScreen', {
          //   item: qrScanResponse,
          // });
          // navigation.navigate('QrCart', {
          //   item: qrScanResponse,
          // });
        }
        if (
          qrScanResponse.type === 'material' ||
          qrScanResponse.type === 'loan'
        ) {
          _setScanCode(null);
          // navigation.navigate('MatLoanItemScreen', {
          //   item: qrScanResponse,
          // });
          // navigation.navigate('QrCart', {
          //   item: qrScanResponse,
          // });
        }
      }
    }
    return () => {
      isMountedRef.current = false;
    };
  }, [qrScanResponse]);

  // ----- GETTING QRCODE TYPE FROM ROUTE
  useEffect(() => {
    isMountedRef.current = true;
    if (isMountedRef.current) {
      if (route.params && route.params.type) {
        setScanType(route.params.type);
      }
    }
    return () => {
      isMountedRef.current = false;
    };
  }, [route]);

  const handleBarCodeScanned = ({ type, data }) => {
    if (!scanned) {
      setScanned(true);

      if (scanType === 'search') {
        const formatted = data.includes('https://cotsverige.se/qr/')
          ? data.replace('https://cotsverige.se/qr/', '')
          : data;

        searchQrCode(formatted);
      }

      if (scanType === 'search_order_tool') {
        navigation.navigate('OrderItemScreen', {
          type: 'search_order_tool',
          code: data,
        });
      }

      if (scanType === 'invent') {
        const formatted = data.includes('https://cotsverige.se/qr/')
          ? data.replace('https://cotsverige.se/qr/', '')
          : data;

        searchQrInventCode(formatted);
      }

      if (scanType === 'set') {
        _setScannedData(data);
        if (curStockScreen) {
          navigation.navigate(curStockScreen.screen, {
            item: curStockScreen.data,
          });
        } else {
          navigation.navigate('QrCart', {
            data: cartItems,
          });
        }
      }
    }
  };

  const cancelScanning = () => {
    setScanned(false);
    _clearQrCart();

    if (scanType === 'search_order_tool') {
      navigation.navigate('OrderItemScreen', {
        type: 'search_order_tool',
        code: null,
      });
    } else {
      if (scanType === 'set') {
        if (curStockScreen) {
          navigation.navigate(curStockScreen.screen, {
            item: curStockScreen.data,
          });
        } else {
          navigation.goBack();
        }
      } else {
        navigation.goBack();
      }
    }
  };

  const searchQrCode = (qrcode_number: string) => {
    const formData = new FormData();
    formData.append('qr', qrcode_number);
    formData.append('scanType', scanType);
    _searchQrCode(formData);
  };
  const searchQrInventCode = (qrcode_number: string) => {
    const formData = new FormData();
    formData.append('qr', qrcode_number);
    formData.append('scanType', scanType);
    _searchQrInventCode(formData);
  };

  if (hasPermission === null) {
    return (
      <View
        style={{
          flex: 1,
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Text>{t('common.request_camera_permission')}...</Text>
      </View>
    );
  }

  if (hasPermission === false) {
    return (
      <View
        style={{
          flex: 1,
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Text>{t('common.no_access_camera')}</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingComponent>
      <ScrollView contentContainerStyle={isFocus ? styles.openKeyboardContent : styles.contentScrollView}>
        <View
            style={{
              flex: 1,
              flexDirection: 'column',
              justifyContent: 'flex-end',
            }}
        >
          <BarCodeScanner
              onBarCodeScanned={handleBarCodeScanned}
              style={[StyleSheet.absoluteFillObject, styles.container]}
          >
            <View style={styles.layerTop}>
              {scanType === 'invent' && (
                  <Text style={styles.subtitle}>{t('search_item.inventory')}</Text>
              )}
              {cartItems.length === 0 && (
                  <Text style={styles.title}>{t('common.scan_qrcode')}</Text>
              )}
              {cartItems.length !== 0 &&
                  scanType !== 'set' &&
                  scanType !== 'invent' && (
                      <View style={{ position: 'absolute' }}>
                        <View style={styles.item}>
                          <Text style={styles.type}>Name</Text>
                          <Text style={{ ...styles.type, paddingLeft: 15 }}>
                            Type
                          </Text>
                          <Text style={styles.quantity}>Quantity</Text>
                        </View>
                        <FlatList
                            style={styles.cartList}
                            renderItem={({ item }) => (
                                <CartItem
                                    // @ts-expect-error
                                    product={item}
                                    handleItemsCount={_updateItemAmount}
                                />
                            )}
                            // @ts-ignore
                            keyExtractor={(item, index) => item.id}
                            bounces={false}
                            data={cartItems}
                        />
                      </View>
                  )}
              {cartItems.length === 0 && scanType !== 'invent' && (
                  <Text style={styles.subtitle}>{t('common.emptyqrList')}</Text>
              )}
            </View>
            <View style={styles.layerCenter}>
              <View style={styles.layerLeft} />
              <View style={styles.focused} />
              <View style={styles.layerRight} />
            </View>
            <View style={styles.layerBottom} />
          </BarCodeScanner>

          <View style={styles.buttonWrapper}>
            <View style={styles.buttonsContainer}>
              {scanType === 'invent' && (
                  <TextField
                  width={width * 0.9}
                      placeholder={t('common.manuallyInvent')}
                      value={search}
                      onChange={(val) => setSearch(val)}
                      onFocus={() => setIsFocus(true)}
                      onBlur={() => setIsFocus(false)}
                      onEndEditing={() => {
                        if(search) searchQrInventCode(search);
                      }}
                  />
              )}
              {scanned && (
                  <Button
                      text={t('common.retried')}
                      onPress={() => setScanned(false)}
                      style={styles.buttonRetry}
                  />
              )}
              {cartItems.length !== 0 && scanType !== 'invent' && (
                  <Button
                      text='OK'
                      onPress={() => {
                        navigation.navigate('QrCart', {
                          data: cartItems,
                        });
                      }}
                      style={styles.buttonConfirm}
                  />
              )}
            </View>

            <Button
                style={{ marginTop: 10 }}
                outline
                text={t('common.cancel')}
                onPress={cancelScanning}
            />
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingComponent>
  );
};

QRCodeScannerScreen.propTypes = {
  navigation: propTypes.object.isRequired,
  qrScanResponse: propTypes.any,
  _setScanCode: propTypes.func,
  _searchQrInventCode: propTypes.func,
  _setAppError: propTypes.func,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(QRCodeScannerScreen);

// ----- COMPUTED DATA WITH COUNT
// const getItemsWithCount = () => {
//   const tempObj = {};

//   cartItems.forEach((item, index) => {
//     const key = item.id;

//     if (item.type === 'tool') {
//       tempObj[key + index] = { ...item, count: 1 };
//     } else {
//       !tempObj[key]
//         ? (tempObj[key] = { ...item, count: 1 })
//         : (tempObj[key] = { ...item, count: (tempObj[key].count += 1) });
//     }
//   });

//   return Object.values(tempObj);
// };
