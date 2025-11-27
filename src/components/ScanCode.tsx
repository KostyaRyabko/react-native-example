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
    col: {
      flexDirection: 'column',
    },
    contentRow: {
      width: (width - 100) / 2,
      flexDirection: 'row',
      justifyContent: 'center',
    },
    border: {
      borderWidth: 1,
      borderColor: Colors.lightGray,
      borderStyle: 'solid',
      borderRadius: 8,
      paddingHorizontal: 10,
      paddingVertical: 4,
    },
    button: {
      width: (width - 100) / 2,
      marginBottom: 0,
    },
    barcode: {
      minHeight: 45,
      borderWidth: 1,
      borderRadius: 12,
      borderColor: Colors.lightGray,
      backgroundColor: Colors.lightGrayAccent,
      textDecorationLine: 'none',
      paddingHorizontal: 16,
      paddingVertical: 10,
      paddingRight: 40,
      marginBottom: 16,
    },
    barcodeBtn: {
      height: 45,
      borderWidth: 1,
      borderRadius: 12,
      borderColor: Colors.lightGray,
      backgroundColor: Colors.white,
      paddingHorizontal: 16,
      paddingVertical: 10,
      flexDirection: 'row',
      justifyContent: 'center',
      marginBottom: 16,
    },
    barcodeValue: {
      color: Colors.darkGray,
      fontSize: 14,
      lineHeight: 20,
      flexWrap: 'wrap',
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

const ScanCode = ({
  visible, onCloseModal, onScanButtonClick, data, onSave, loading
}: {
  visible: any, onCloseModal: any, onScanButtonClick: any, data: any, onSave: any, loading: any
}) => {
  const { styles } = useStyle();
  const { t } = React.useContext(LocalizationContext);

  const _onSave = () => {
    const formData  = new FormData();
    formData.append('id', data.id)
    formData.append('type', data.type)
    formData.append('barcode', data.barcode)
    onSave(formData);
  };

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
            <Text style={styles.title}>{ t('common.scan_new_code') }</Text>
          </View>
        
          <TouchableWithoutFeedback>
            <View>
              <View style={styles.contentInner}>
                <View style={styles.col}>
                  
                  <View style={styles.barcode}>
                    <Text style={styles.barcodeValue}>{ data ? data.barcode : '' }</Text>
                  </View>
                  
                  <TouchableOpacity
                    style={styles.barcodeBtn}
                    onPress={() => {
                      onScanButtonClick()
                    }}
                  >
                    <FontAwesome name="barcode" size={34} color={Colors.darkGray} />
                  </TouchableOpacity>

                </View>
                <View style={styles.row}>
                  <Button
                    small
                    disabled={!data || data.barcode == null}
                    style={styles.button}
                    text={t('common.save')}
                    onPress={() => {
                      _onSave();
                    }}
                  />
                  
                  <Button
                    small
                    style={styles.button}
                    text={t('common.close')}
                    onPress={() => {
                      onCloseModal();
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

ScanCode.propTypes = {
  visible: PropTypes.bool,
  loading: PropTypes.bool,
  onCloseModal: PropTypes.func,
  onScanButtonClick: PropTypes.func,
  data: PropTypes.any,
  onSave: PropTypes.any,
};

ScanCode.defaultProps = {
  visible: false,
  loading: false,
  onCloseModal: () => {},
  onScanButtonClick: () => {},
  onSave: () => {},
};

export default ScanCode;
