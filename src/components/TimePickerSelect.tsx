import React, { useState, useEffect, useRef } from 'react';
import propTypes from 'prop-types';
import {
  StyleSheet, Platform, Dimensions, TouchableOpacity, View, Text, Modal, Picker, useWindowDimensions,
} from 'react-native';
import moment from 'moment';
import 'moment/locale/sv';
import { Colors, Typography, containerWidth } from '../styles';
import { FontAwesome } from '@expo/vector-icons';

const useStyle = () => {
  const { width, height } = useWindowDimensions();
  const styles = StyleSheet.create({
    modalWrapper: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#00000066',
    },
    modalContent: {
      backgroundColor: Colors.white,
      paddingTop: 40,
      paddingBottom: 50,
      width: Platform.OS === 'ios' && width > height ? width - 140 : width - 40,
      flexDirection: 'column',
      justifyContent: 'center',
    },
    inputWrapper: {
      alignItems: 'center',
    },
    dateFieldWrapper: {
      height: 60,
      width: (width - 48),
      flexDirection: 'row',
      justifyContent: 'space-between',
      borderWidth: 1,
      borderRadius: 12,
      borderColor: Colors.lightGray,
      backgroundColor: Colors.white,
      paddingHorizontal: Platform.OS === 'ios' ? 16 : 10,
      paddingVertical: 18,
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
    label: {
      ...Typography.interRegular,
      fontSize: 12,
      lineHeight: 25,
      transform: [{
        translateY: -10,
      }],
      backgroundColor: Colors.white,
      color: Colors.lightGray,
      position: 'absolute',
      top: -1,
      left: 15,
      zIndex: 9,
      paddingHorizontal: 5,
    },
    pickerWrapper: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginHorizontal: 20,
    },
    picker: {
      width: (width - 80),
      height: 45,
      backgroundColor: Colors.white,
      borderColor: Colors.white,
      borderWidth: 0,
      justifyContent: 'center',
      textAlign: 'center',
    },
    pickerItem: {
      height: 44,
      color: Colors.black,
      textAlign: 'center',
    },
    doneWrapper: {
      position: 'absolute',
      bottom: 10,
      right: 10,
      flexDirection: 'row',
      justifyContent: 'flex-end',
    },
    done: {
      ...Typography.interMedium,
      color: Colors.black,
      fontSize: 14,
      paddingTop: 1,
      paddingRight: 11,
    },
  });

  return { styles };
}

const TimePicker = ({
  value, label, onChange, width, style,
}) => {
  const { styles } = useStyle();
  const isMountedRef = useRef(null);
  const [date, setDate] = useState(value);
  const [show, setShow] = useState(false);

  const inputWidth = width ? { width } : { ...containerWidth };

  const onClose = () => {
    setShow(false);
    onChange(date);
  };

  useEffect(() => {
    isMountedRef.current = true;
    if (isMountedRef.current) {
      setDate(value);
    }
    return () => {
      isMountedRef.current = false;
    };
  }, [value]);

  return (
    <View>
      {(Platform.OS === 'ios') && (
        <View>
          <TouchableOpacity
            onPress={() => {
              setShow(true);
            }}
          >
            <View style={styles.inputWrapper}>
                {label && <Text style={styles.label}>{label}</Text> }
              <View style={[styles.dateFieldWrapper, style, inputWidth]}>
                <Text style={styles.dateField}>
                  {date}
                </Text>
                <FontAwesome name="clock-o" size={17} color={Colors.placeholderText} />
              </View>
            </View>
          </TouchableOpacity>
          {show && (
            <Modal
              visible={show}
              transparent
            >
              <View style={styles.modalWrapper}>
                <View style={styles.modalContent}>
                  <TouchableOpacity
                    style={styles.doneWrapper}
                    onPress={onClose}
                  >
                    <Text style={styles.done}>OK</Text>
                  </TouchableOpacity>
                  <View style={styles.pickerWrapper}>
                    <Picker
                      style={styles.picker}
                      itemStyle={styles.pickerItem}
                      selectedValue={date}
                      onValueChange={(value) => setDate(value)}
                    >
                      <Picker.Item label="08:00" value="08:00" />
                      <Picker.Item label="08:30" value="08:30" />
                      <Picker.Item label="09:00" value="09:00" />
                      <Picker.Item label="09:30" value="09:30" />
                      <Picker.Item label="10:00" value="10:00" />
                      <Picker.Item label="10:30" value="10:30" />
                      <Picker.Item label="11:00" value="11:00" />
                      <Picker.Item label="11:30" value="11:30" />
                      <Picker.Item label="12:00" value="12:00" />
                      <Picker.Item label="12:30" value="12:30" />
                      <Picker.Item label="13:00" value="13:00" />
                      <Picker.Item label="13:30" value="13:30" />
                      <Picker.Item label="14:00" value="14:00" />
                      <Picker.Item label="14:30" value="14:30" />
                      <Picker.Item label="15:00" value="15:00" />
                      <Picker.Item label="15:30" value="15:30" />
                      <Picker.Item label="16:00" value="16:00" />
                      <Picker.Item label="16:30" value="16:30" />
                      <Picker.Item label="17:00" value="17:00" />
                      <Picker.Item label="17:30" value="17:30" />
                      <Picker.Item label="18:00" value="18:00" />
                      <Picker.Item label="18:30" value="18:30" />
                      <Picker.Item label="19:00" value="19:00" />
                      <Picker.Item label="19:30" value="19:30" />
                      <Picker.Item label="20:00" value="20:00" />
                    </Picker>

                  </View>
                
                </View>
              </View>
            </Modal>
          )}
        </View>
      )}
      {(Platform.OS === 'android' && (
        <View style={styles.inputWrapper}>
          {label && <Text style={styles.label}>{label}</Text> }
          <View style={[styles.dateFieldWrapper, style, inputWidth]}>
            
            <Picker
              style={[styles.picker, {
                height: 20,
                width: 80,
              }]}
              itemStyle={styles.pickerItem}
              selectedValue={date}
              onValueChange={(value) => {
                setDate(value);
                onChange(value);
              }}
              mode="dropdown"
            >
              <Picker.Item label="08:00" value="08:00" />
              <Picker.Item label="08:30" value="08:30" />
              <Picker.Item label="09:00" value="09:00" />
              <Picker.Item label="09:30" value="09:30" />
              <Picker.Item label="10:00" value="10:00" />
              <Picker.Item label="10:30" value="10:30" />
              <Picker.Item label="11:00" value="11:00" />
              <Picker.Item label="11:30" value="11:30" />
              <Picker.Item label="12:00" value="12:00" />
              <Picker.Item label="12:30" value="12:30" />
              <Picker.Item label="13:00" value="13:00" />
              <Picker.Item label="13:30" value="13:30" />
              <Picker.Item label="14:00" value="14:00" />
              <Picker.Item label="14:30" value="14:30" />
              <Picker.Item label="15:00" value="15:00" />
              <Picker.Item label="15:30" value="15:30" />
              <Picker.Item label="16:00" value="16:00" />
              <Picker.Item label="16:30" value="16:30" />
              <Picker.Item label="17:00" value="17:00" />
              <Picker.Item label="17:30" value="17:30" />
              <Picker.Item label="18:00" value="18:00" />
              <Picker.Item label="18:30" value="18:30" />
              <Picker.Item label="19:00" value="19:00" />
              <Picker.Item label="19:30" value="19:30" />
              <Picker.Item label="20:00" value="20:00" />
            </Picker>
            <FontAwesome style={{ position: 'absolute', top: 22, right: 15 }} name="clock-o" size={17} color={Colors.placeholderText} />
          </View>
        </View>


      ))}
    </View>
  );
};

TimePicker.propTypes = {
  value: propTypes.string.isRequired,
  label: propTypes.oneOfType([propTypes.string, propTypes.any]),
  onChange: propTypes.func.isRequired,
  width: propTypes.number,
  style: propTypes.object,
};

TimePicker.defaultProps = {
  label: null,
  style: {},
};

export default TimePicker;
