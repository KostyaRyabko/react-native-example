import React, { useEffect, useState } from 'react';
import propTypes from 'prop-types';
import RNPickerSelect from 'react-native-picker-select';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import {StyleSheet, Dimensions, View, Text, Image, useWindowDimensions, Platform} from 'react-native';
import { Colors, Typography, errorMessage } from '../styles';

const useStyle = () => {
  const { width, height } = useWindowDimensions();
  const styles = StyleSheet.create({
    wrapper: {
      marginBottom: 16,
    },
    formInput: {
      ...Typography.interRegular,
      height: 45,
      width: Platform.OS === 'ios' && width > height ? width - 140 : width - 40,
      borderWidth: 1,
      borderRadius: 5,
      borderColor: Colors.lightGray,
      color: Colors.darkGray,
      textDecorationLine: 'none',
      fontSize: 14,
      lineHeight: 20,
      paddingHorizontal: 16,
      paddingVertical: 8,
      overflow: 'hidden',
    },
    errorMessage: {
      ...errorMessage,
    },
    currentIcon: {
      position: 'absolute',
      top: 6,
      left: 4,
    },
  });
  let pickerSelectStyles = StyleSheet.create({
    inputIOS: {
      ...styles.formInput,
    },
    inputAndroid: {
      ...styles.formInput,
    },
    viewContainer: {
      overflow: 'hidden',
      height: 45,
    },
    iconContainer: {
      top: 5,
      right: 5,
    },
    placeholder: {
      color: Colors.placeholderText,
    },
  });

  return { styles, pickerSelectStyles };
};

const SelectField = ({
  value,
  onChange,
  onDone,
  items,
  placeholder,
  error,
  style,
  showIcon,
  icon,
  withFlag,
  disabled,
}) => {
  const { styles, pickerSelectStyles } = useStyle();
  const [pickerStyles, setPickerStyles] = useState(pickerSelectStyles);

  useEffect(() => {
    setStyles();
  }, [style]);

  const setStyles = () => {
    if (style) {
      let _pickerStyles = { ...pickerStyles };
      _pickerStyles.inputIOS = {
        ..._pickerStyles.inputIOS,
        ...style.inputIOS,
        ...style.flagStyle,
      };

      _pickerStyles.inputAndroid = {
        ..._pickerStyles.inputAndroid,
        ...style.inputAndroid,
        ...style.flagStyle,
      };

      _pickerStyles.placeholder = {
        ..._pickerStyles.placeholder,
        ...style.placeholder,
      };

      _pickerStyles.viewContainer = {
        ..._pickerStyles.viewContainer,
        ...style.viewContainer,
      };
      setPickerStyles(_pickerStyles);
    }
  };

  const getIcon = () => {
    if (!showIcon) {
      return false;
    }
    if (!icon) {
      return (
        <MaterialCommunityIcons
          name='menu-down'
          size={32}
          color={Colors.darkGray}
        />
      );
    } else {
      return icon;
    }
  };

  const getFlag = () => {
    return value === 'sv' ? (
      <Image
        style={styles.currentIcon}
        source={require('../assets/images/sv_lang.png')}
      />
    ) : (
      <Image
        style={styles.currentIcon}
        source={require('../assets/images/en_lang.png')}
      />
    );
  };

  return (
    <View style={[styles.wrapper, style ? style.wrapper : {}]}>
      {withFlag && getFlag()}
      <RNPickerSelect
        style={pickerStyles}
        value={value}
        onValueChange={onChange}
        onDonePress={onDone}
        useNativeAndroidPickerStyle={false}
        fixAndroidTouchableBug={true}
        items={items}
        placeholder={placeholder}
        Icon={getIcon}
        disabled={disabled}
      />
      {error && <Text style={styles.errorMessage}>{error.join(', ')}</Text>}
    </View>
  );
};

SelectField.propTypes = {
  value: propTypes.any,
  onChange: propTypes.func.isRequired,
  items: propTypes.array.isRequired,
  onDone: propTypes.func,
  placeholder: propTypes.object,
  error: propTypes.oneOfType([propTypes.any, propTypes.string]),
  style: propTypes.object,
  showIcon: propTypes.bool,
  icon: propTypes.any,
  withFlag: propTypes.any,
  disabled: propTypes.bool,
};

SelectField.defaultProps = {
  error: null,
  value: null,
  placeholder: {
    label: 'Select an item...',
    value: null,
    color: '#9EA0A4',
  },
  style: null,
  showIcon: true,
  icon: null,
  withFlag: null,
  disabled: false,
};

export default SelectField;
