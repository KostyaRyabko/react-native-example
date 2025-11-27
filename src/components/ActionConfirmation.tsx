import React from 'react';
import PropTypes from 'prop-types';
import {
  StyleSheet, useWindowDimensions, View, Text, Modal, ActivityIndicator, TouchableWithoutFeedback, TouchableOpacity,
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
}

const ActionConfirmation = ({
  visible, onCloseModal, onScanButtonClick, onBackClick, loading,
}: {
  visible: any, onCloseModal: any, onScanButtonClick: any, onBackClick: any, loading: any,
}) => {
  const { styles } = useStyle();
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
            <Text style={styles.title}>{ t('common.done') }</Text>
          </View>
        
          <TouchableWithoutFeedback>
            <View>
              <View style={styles.contentInner}>
                <View style={styles.row}>
                  <View style={styles.contentRow}>
                    <FontAwesome name="check" size={44} color={Colors.green} />
                  </View>
                  <TouchableOpacity
                    style={[styles.contentRow, styles.border]}
                    onPress={() => {
                      onScanButtonClick()
                    }}
                  >
                    <FontAwesome name="qrcode" size={44} color="black" />
                  </TouchableOpacity>
                </View>
                <View style={styles.row}>
                  <Button
                    small
                    style={styles.button}
                    text={t('common.back')}
                    onPress={() => {
                      onBackClick()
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

ActionConfirmation.propTypes = {
  visible: PropTypes.bool,
  loading: PropTypes.bool,
  onCloseModal: PropTypes.func,
  onScanButtonClick: PropTypes.func,
  onBackClick: PropTypes.func,
};

ActionConfirmation.defaultProps = {
  visible: false,
  loading: false,
  onCloseModal: () => {},
  onScanButtonClick: () => {},
  onBackClick: () => {},
};

export default ActionConfirmation;
