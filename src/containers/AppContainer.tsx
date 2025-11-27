import React, { useState, useEffect, useRef } from 'react';
import { View, StyleSheet } from 'react-native';
import * as Notifications from 'expo-notifications';
import { connect } from 'react-redux';
import propTypes from 'prop-types';
import {
  useFonts,
  Inter_400Regular,
  Inter_500Medium,
} from '@expo-google-fonts/inter';
import Router from '../navigations';

import * as NavigationService from '../services/NavigationService';
import { registerForPushNotifications } from '../services/permisions/push';

import AppLoading from '../components/AppLoading';
import NotifyModal from '../components/NotifyModal';
import ActionConfirmation from '../components/ActionConfirmation';
import ScanCode from '../components/ScanCode';

import {
  setAppError,
  setLoadingVisible,
  setSuccessVisible,
  setActionConfirmationVisible,
  setScanCodeVisible,
  setScanCodeData,
  setScannedData,
} from '../actions/common';
import { getOrderInfo } from "../actions/order";
import { authGetInfo } from "../actions/auth";

import { setBarCode } from '../actions/action';

import { loadLocale } from '../locales';
import { t } from 'i18n-js';
import {getData} from "../services/localStorage";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: false,
    shouldSetBadge: false,
  }),
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-between',
  },
});

const mapStateToProps = (state: any) => {
  return {
    error: state.common.error,
    success: state.common.success,
    loadingVisible: state.common.loadingVisible,
    actionConfirmationVisible: state.common.actionConfirmationVisible,
    scanCodeVisible: state.common.scanCodeVisible,
    scanCodeData: state.common.scanCodeData,
    curOrderInfo: state.order.curOrderInfo,
  };
};

const mapDispatchToProps = (
  dispatch: (arg0: { type: string; payload: any }) => any,
) => {
  return {
    _setAppError: (value: any) => dispatch(setAppError(value)),
    _setSuccessVisible: (value: any) => dispatch(setSuccessVisible(value)),
    _setLoadingVisible: (value: any) => dispatch(setLoadingVisible(value)),
    _setActionConfirmationVisible: (value: any) =>
      dispatch(setActionConfirmationVisible(value)),
    _setScanCodeVisible: (value: any) => dispatch(setScanCodeVisible(value)),
    _setScanCodeData: (value: any) => dispatch(setScanCodeData(value)),
    _setScannedData: (value: any) => dispatch(setScannedData(value)),
    _setBarCode: (value: any) => dispatch(setBarCode(value)),
    _getOrderInfo: (value: any) => dispatch(getOrderInfo(value)),
    _authGetInfo: (value) => dispatch(authGetInfo(value)),
  };
};
/*
let customFonts = {
  'Poppins-Black': require('../assets/fonts/Poppins/Poppins-Black.ttf'),
  'Poppins-Bold': require('../assets/fonts/Poppins/Poppins-Bold.ttf'),
  'Poppins-Medium': require('../assets/fonts/Poppins/Poppins-Medium.ttf'),
  'Poppins-Regular': require('../assets/fonts/Poppins/Poppins-Regular.ttf'),
  'Poppins-SemiBold': require('../assets/fonts/Poppins/Poppins-SemiBold.ttf'),
  'Butler-Black': require('../assets/fonts/Butler/Butlerblack.ttf'),
  'Butler-Bold': require('../assets/fonts/Butler/Butlerbold.ttf'),
  'Butler-Medium': require('../assets/fonts/Butler/Butlermedium.ttf'),
  'Butler-Regular': require('../assets/fonts/Butler/Butler.ttf'),
  'Butler-ExtraBold': require('../assets/fonts/Butler/Butlerextrabold.ttf'),
};
*/
const AppContainer = ({
  navigation,
  error,
  _setAppError,
  loadingVisible,
  _setLoadingVisible,
  success,
  _setSuccessVisible,
  actionConfirmationVisible,
  _setActionConfirmationVisible,
  scanCodeVisible,
  _setScanCodeVisible,
  _setScanCodeData,
  scanCodeData,
  _setScannedData,
  _setBarCode,
  _getOrderInfo,
  _authGetInfo,
  curOrderInfo
}: {
  navigation: any;
  error: any;
  _setAppError: any;
  loadingVisible: any;
  _setLoadingVisible: any;
  success: any;
  _setSuccessVisible: any;
  actionConfirmationVisible: any;
  _setActionConfirmationVisible: any;
  scanCodeVisible: any;
  _setScanCodeVisible: any;
  _setScanCodeData: any;
  scanCodeData: any;
  _setScannedData: any;
  _setBarCode: any;
  _getOrderInfo: any;
  _authGetInfo: any;
  curOrderInfo: any;
}) => {
  const isMountedRef = useRef(false);
  const [errorModalVisible, setErrorModalVisible] = useState(false);
  const [errorText, setErrorText] = useState('');

  const [expoPushToken, setExpoPushToken] = useState('');
  const [notification, setNotification] = useState(false);
  const [notificationData, setNotificationData] = useState(null);
  const notificationListener = useRef(null);
  const responseListener = useRef(null);

  let [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
  });

  useEffect(() => {
    registerForPushNotifications().then((token) => setExpoPushToken(token));

    notificationListener.current =
        Notifications.addNotificationReceivedListener((notification) => {
          setNotification(notification);
        });

    responseListener.current =
        Notifications.addNotificationResponseReceivedListener((response) => {
          console.log(response);
        });

    return () => {
      Notifications.removeNotificationSubscription(notificationListener);
      Notifications.removeNotificationSubscription(responseListener);
    };
  }, []);

  const initI18 = async () => {
    await loadLocale();
  };

  useEffect(() => {
    isMountedRef.current = true;
    if (isMountedRef.current) {
      initI18();
    }
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  useEffect(() => {
    isMountedRef.current = true;
    if (isMountedRef.current) {
      if (error !== null) {
        setErrorModalVisible(true);
        try {
          if (typeof error === 'string') {
            setErrorText(error);
          }
          if (Object.prototype.toString.call(error) === '[object Array]') {
            setErrorText(error.join(', '));
          }
          if (Object.prototype.toString.call(error) === '[object Object]') {
            let errors: any[] = [];
            Object.keys(error).map((objectKey) => {
              const messages = error[objectKey];
              errors = messages.concat(errors);
              return objectKey;
            });
            setErrorText(errors.join(', '));
          }
        } catch (e) {
          setErrorText('');
        }
      }
    }
    return () => {
      isMountedRef.current = false;
    };
  }, [error]);

  useEffect(() => {
    if(notificationData === curOrderInfo?.id) onOpenOrder();
  }, [curOrderInfo]);

  const closeErrorModal = () => {
    setErrorModalVisible(false);
    _setAppError(null);
  };

  const onOpenOrder = () => {
    if(curOrderInfo?.status === 0 && curOrderInfo?.type === 1) {
      NavigationService.navigate('SellerOrderItemScreen', {
        order: curOrderInfo,
      });
    } else if((curOrderInfo?.status === 1 || curOrderInfo?.status === 2) && curOrderInfo?.type === 1) {
      NavigationService.navigate('OrderItemScreen', {
        order: curOrderInfo,
      });
    } else if(curOrderInfo?.status === 2 && curOrderInfo?.type === 1) {
      NavigationService.navigate('DriverPickScreen', {
        order: curOrderInfo,
      });
    } else {
      NavigationService.navigate('DriverDeliverScreen', {
        order: curOrderInfo,
      });
    }
    setNotificationData(null);
  }

  return (
    <View style={{ flex: 1 }}>
      <View style={styles.container}>
        {!fontsLoaded ? <AppLoading withCancel={false} /> : <Router />}
      </View>
      {fontsLoaded && loadingVisible && (
        <AppLoading
          withCancel={false}
          visible={loadingVisible}
          onClose={() => {
            _setLoadingVisible(false);
          }}
        />
      )}
      <NotifyModal
        title={t('common.error')}
        text={errorText}
        visible={errorModalVisible}
        onCloseModal={closeErrorModal}
        isError={true}
      />
      <NotifyModal
        title=''
        text={t('common.success')}
        visible={success}
        onCloseModal={() => {
          _setSuccessVisible(false);
        }}
      />

      <ActionConfirmation
        visible={actionConfirmationVisible}
        onCloseModal={() => {
          _setActionConfirmationVisible(false);
        }}
        onScanButtonClick={() => {
          _setActionConfirmationVisible(false);
          _setScanCodeVisible(false);
          NavigationService.navigate('QRCodeScannerScreen', {
            type: 'search',
          });
        }}
        onBackClick={() => {
          _setActionConfirmationVisible(false);
          NavigationService.navigate('SearchItemScreen');
        }}
      />

      <ScanCode
        visible={scanCodeVisible}
        loading={loadingVisible}
        data={scanCodeData}
        onCloseModal={() => {
          _setScannedData(null);
          _setScanCodeData(null);
          _setScanCodeVisible(false);
        }}
        onScanButtonClick={() => {
          _setActionConfirmationVisible(false);
          _setScanCodeVisible(false);
          NavigationService.navigate('QRCodeScannerScreen', {
            type: 'set',
          });
        }}
        onSave={(data) => {
          _setBarCode(data);
        }}
      />
    </View>
  );
};

AppContainer.propTypes = {
  navigation: propTypes.any,
  error: propTypes.any,
  loadingVisible: propTypes.bool,
  isEnableNotification: propTypes.bool,
  curOrderInfo: propTypes.object,
  _setAppError: propTypes.func,
  _setBarCode: propTypes.func,
  _setLoadingVisible: propTypes.func,
  _setSuccessVisible: propTypes.func,
  _setEnableNotification: propTypes.func,
  _getOrderInfo: propTypes.func,
  _authGetInfo: propTypes.func,
  success: propTypes.bool,
};

AppContainer.defaultProps = {
  error: null,
};

export default connect(mapStateToProps, mapDispatchToProps)(AppContainer);
