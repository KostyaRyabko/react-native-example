import React, { useState } from 'react';
import PropTypes from 'prop-types';
import {
  StyleSheet,
  Dimensions,
  View,
  Text,
  Modal,
  TouchableWithoutFeedback,
  TouchableOpacity,
  ActivityIndicator,
  useWindowDimensions,
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { Colors, Typography } from '../styles';

import LocalizationContext from '../context/LocalizationContext';
import Button from './Button';

const useStyle = () => {
  const { width } = useWindowDimensions();
  const styles = StyleSheet.create({
    modalWrapper: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'rgba(0, 0, 0, .64)',
    },
    modalContent: {
      backgroundColor: Colors.white,
      width: width - 50,
      borderRadius: 15,
      padding: 20,
    },
    title: {
      ...Typography.interRegular,
      fontSize: 20,
      textAlign: 'center',
      color: Colors.black,
    },
    text: {
      ...Typography.interRegular,
      fontSize: 16,
      marginTop: 25,
    },
    contentInner: {
      marginTop: 20,
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 20,
    },
    checkIcon: {
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 40,
      marginTop: 10,
    },
    button: {
      width: (width - 100) / 2,
      marginBottom: 0,
    },
    loadingWrapper: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      position: 'absolute',
      top: 0,
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: Colors.bgOpacity,
      zIndex: 9999,
      borderRadius: 12,
    },
  });

  return { styles };
};

const OrderPickedModal = ({
  visible, onCloseClick, onNextClick, data, loading
}: {
  visible: any, onCloseClick: any, onNextClick: any, data: any, loading: any
}) => {
  const {styles} = useStyle();
  const { t } = React.useContext(LocalizationContext);

  return (
    <Modal
      visible={visible}
      transparent
    >
      <View style={styles.modalWrapper}>
        <View style={styles.modalContent}>

          {loading && (
            <View style={styles.loadingWrapper}>
              <ActivityIndicator
                size="large"
                color={Colors.darkBlue}
              />
            </View>
          )}
          <View>
            <Text style={styles.title}>{ t('driver.order_picked') }</Text>
          </View>
        
          <TouchableWithoutFeedback>
            <View>
              <View style={styles.contentInner}>
                <View style={styles.checkIcon}>
                  <FontAwesome name="check" size={44} color={Colors.green} />
                </View>
                <View style={styles.row}>
                  <Button
                    small
                    disabled={loading}
                    style={styles.button}
                    text={t('common.next')}
                    onPress={() => {
                      onNextClick();
                    }}
                  />
                  
                  <Button
                    small
                    disabled={loading}
                    style={styles.button}
                    text={t('common.close')}
                    onPress={() => {
                      onCloseClick();
                    }}
                  />
                </View>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </View>
    </Modal>
  );
};

OrderPickedModal.propTypes = {
  visible: PropTypes.bool,
  loading: PropTypes.bool,
  onCloseClick: PropTypes.func,
  onNextClick: PropTypes.func,
  data: PropTypes.any,
};

OrderPickedModal.defaultProps = {
  visible: false,
  loading: false,
  onCloseClick: () => {},
  onNextClick: () => {},
  data: null,
};

export default OrderPickedModal;
