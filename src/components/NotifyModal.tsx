import React from 'react';
import PropTypes from 'prop-types';
import {
  StyleSheet,
  Dimensions,
  View,
  Text,
  Modal,
  TouchableHighlight,
  TouchableWithoutFeedback,
  TouchableOpacity, useWindowDimensions,
} from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Colors, Typography } from '../styles';
import LocalizationContext from '../context/LocalizationContext';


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
      paddingHorizontal: 20,
      paddingVertical: 24,
    },
    title: {
      ...Typography.interRegular,
      textAlign: 'center',
      fontSize: 16,
      color: Colors.black,
    },
    text: {
      ...Typography.interRegular,
      fontSize: 16,
      marginTop: 25,
      color: Colors.black,
    },
    closeBtn: {
      height: 25,
      width: 25,
      backgroundColor: Colors.grayBg,
      borderRadius: 25,
      alignItems: 'center',
      justifyContent: 'center',
      position: 'absolute',
      top: 0,
      right: 0,
    },
  });

  return { styles };
};

const NotifyModal = ({ title, text, visible, onCloseModal, isError }) => {
  const { styles } = useStyle();
  const { t } = React.useContext(LocalizationContext);

  return (
    <Modal visible={visible} transparent>
      <TouchableOpacity
        style={styles.modalWrapper}
        onPress={() => {
          onCloseModal();
        }}
      >
        <View style={styles.modalContent}>
          <View
            style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              position: 'relative',
            }}
          >
            {isError && <Text style={styles.title}>{t('common.error')}</Text>}
            <TouchableOpacity style={styles.closeBtn} onPress={onCloseModal}>
              <MaterialCommunityIcons
                style={{ position: 'absolute', top: '18%', left: '20%' }}
                name='close'
                size={15}
                color={Colors.darkGray}
              />
            </TouchableOpacity>
          </View>
          <TouchableWithoutFeedback>
            <View>
              <Text style={[styles.text, isError ? { color: Colors.red } : {}]}>
                {text.includes('Reservations')
                  ? text.replace('Reservations', 'Bokningar')
                  : text}
              </Text>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableOpacity>
    </Modal>
  );
};

NotifyModal.propTypes = {
  title: PropTypes.string,
  text: PropTypes.string,
  visible: PropTypes.bool,
  isError: PropTypes.bool,
  onCloseModal: PropTypes.func,
};

NotifyModal.defaultProps = {
  title: '',
  text: '',
  visible: false,
  isError: false,
  onCloseModal: () => {},
};

export default NotifyModal;
