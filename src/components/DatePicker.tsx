import React, { useState } from 'react';
import propTypes from 'prop-types';
import {
  StyleSheet,
  Platform,
  Dimensions,
  TouchableOpacity,
  View,
  Text,
  Modal, useWindowDimensions,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import moment from 'moment';
import 'moment/locale/sv';
import { Colors, Typography, containerWidth } from '../styles';
import { FontAwesome, Ionicons } from '@expo/vector-icons';

//moment().locale("sv");

const useStyle = () => {
  const { width } = useWindowDimensions();
  const styles = StyleSheet.create({
    modalWrapper: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'flex-end',
      backgroundColor: Platform.OS === 'ios' ? '#00000066' : 'transparent',
    },
    modalContent: {
      backgroundColor: '#d0d4da',
      width: '100%',
    },
    modalViewMiddle: {
      height: 45,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingHorizontal: 10,
      backgroundColor: '#f8f8f8',
      borderTopWidth: 1,
      borderTopColor: '#dedede',
      zIndex: 2,
    },
    inputWrapper: {
      alignItems: 'center',
    },
    dateFieldWrapper: {
      height: 45,
      width: width - 20,
      flexDirection: 'row',
      justifyContent: 'space-between',
      borderWidth: 1,
      borderRadius: 4,
      borderColor: Colors.lightGray,
      backgroundColor: Colors.white,
      paddingHorizontal: 16,
      paddingVertical: 10,
      marginBottom: 16,
      overflow: 'hidden',
    },
    dateField: {
      ...Typography.interRegular,
      color: Colors.darkGray,
      textDecorationLine: 'none',
      fontSize: 14,
      lineHeight: 20,
    },
    done: {
      color: '#007aff',
      fontWeight: '600',
      fontSize: 17,
      paddingTop: 1,
      paddingRight: 11,
    },
    chevronContainer: {
      flexDirection: 'row',
    },
    chevron: {
      width: 15,
      height: 15,
      backgroundColor: 'transparent',
      borderColor: '#a1a1a1',
      borderTopWidth: 1.5,
      borderRightWidth: 1.5,
    },
    chevronUp: {
      marginLeft: 11,
      transform: [{ translateY: 4 }, { rotate: '-45deg' }],
    },
    chevronDown: {
      marginLeft: 22,
      transform: [{ translateY: -5 }, { rotate: '135deg' }],
    },
    chevronActive: {
      borderColor: '#007aff',
    },
    label: {
      ...Typography.interRegular,
      fontSize: 12,
      lineHeight: 25,
      transform: [
        {
          translateY: -10,
        },
      ],
      backgroundColor: Colors.white,
      color: Colors.lightGray,
      position: 'absolute',
      top: -1,
      left: 15,
      zIndex: 9,
      paddingHorizontal: 5,
    },
  });

  return { styles };
};

const DatePicker = ({
  value,
  label,
  modeValue,
  onChange,
  width,
  style,
  minimumDate,
  maximumDate,
}) => {
  const { styles } = useStyle();
  const [date, setDate] = useState(value);
  const [show, setShow] = useState(false);
  const inputWidth = width ? { width } : { ...containerWidth };

  const _onChange = (event, selectedDate) => {
    const currentDate = selectedDate || date;
    setShow(Platform.OS === 'ios');
    setDate(currentDate);
    onChange(currentDate);
  };

  const onClose = () => {
    setShow(false);
  };

  return (
    <View>
      <TouchableOpacity
        onPress={() => {
          setShow(true);
        }}
      >
        <View style={styles.inputWrapper}>
          {label && <Text style={styles.label}>{label}</Text>}
          <View style={[styles.dateFieldWrapper, style, inputWidth]}>
            <Text style={styles.dateField}>
              {moment(date).format(modeValue === 'time' ? 'HH:mm' : 'YYYY-MM-DD')}
            </Text>
            {
              modeValue === 'time' ?
              <Ionicons
                  name='ios-time-outline'
                  size={17}
                  color={Colors.placeholderText}
              /> :
              <FontAwesome
                  name='calendar'
                  size={17}
                  color={Colors.placeholderText}
              />
            }
          </View>
        </View>
      </TouchableOpacity>
      {show && Platform.OS === 'ios' && (
        <Modal visible={show} transparent>
          <View style={styles.modalWrapper}>
            <View style={styles.modalContent}>
              <View style={styles.modalViewMiddle}>
                <View style={styles.chevronContainer}>
                  <View style={[styles.chevron, styles.chevronUp]} />
                  <View style={[styles.chevron, styles.chevronDown]} />
                </View>
                <TouchableOpacity onPress={onClose}>
                  <Text style={styles.done}>Done</Text>
                </TouchableOpacity>
              </View>
              <DateTimePicker
                minimumDate={minimumDate}
                maximumDate={maximumDate}
                timeZoneOffsetInMinutes={0}
                value={date}
                mode={modeValue}
                minuteInterval={30}
                is24Hour
                display='spinner'
                onChange={_onChange}
              />
            </View>
          </View>
        </Modal>
      )}
      {show && Platform.OS === 'android' && (
        <DateTimePicker
          minimumDate={minimumDate}
          maximumDate={maximumDate}
          timeZoneOffsetInMinutes={0}
          value={date}
          mode={modeValue}
          minuteInterval={30}
          is24Hour
          display='default'
          onChange={_onChange}
        />
      )}
    </View>
  );
};

DatePicker.propTypes = {
  value: propTypes.object.isRequired,
  label: propTypes.oneOfType([propTypes.string, propTypes.any]),
  onChange: propTypes.func.isRequired,
  width: propTypes.number,
  modeValue: propTypes.string,
  style: propTypes.object,
  minimumDate: propTypes.oneOfType([propTypes.object, propTypes.any]),
  maximumDate: propTypes.oneOfType([propTypes.object, propTypes.any]),
};

DatePicker.defaultProps = {
  label: null,
  style: {},
  minimumDate: null,
  maximumDate: null,
  modeValue: 'date'
};

export default DatePicker;
