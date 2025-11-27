import React, { useState } from 'react';
import propTypes from 'prop-types';
import { StyleSheet, TextInput, Text, View } from 'react-native';
import { Colors, Typography, errorMessage, containerWidth } from '../styles';

const styles = StyleSheet.create({
  wrapper: {
    marginBottom: 16,
  },
  inputWrapper: {
    alignItems: 'center',
  },
  formInput: {
    ...Typography.interRegular,
    ...containerWidth,
    height: 45,
    borderWidth: 1,
    borderRadius: 5,
    borderColor: Colors.lightGray,
    backgroundColor: Colors.white,
    color: Colors.darkGray,
    textDecorationLine: 'none',
    fontSize: 14,
    lineHeight: 18,
    paddingHorizontal: 10,
    paddingVertical: 8,
    paddingRight: 35,
  },
  label: {
    ...Typography.interRegular,
    fontSize: 12,
    lineHeight: 16,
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
    zIndex: 2,
    paddingHorizontal: 5,
  },
  errorMessage: {
    marginTop: 7,
    ...errorMessage,
  },
  icon: {
    position: 'absolute',
    top: 12,
    right: 15,
  },
});

type KeyboardTypes = 'numeric' | 'default' | 'visible-password';

const getKeyboardType = (type: string): KeyboardTypes => {
  let keyboardType: KeyboardTypes = 'visible-password';
  switch (type) {
    case 'text':
      keyboardType = 'visible-password';
      break;
    case 'number':
      keyboardType = 'numeric';
      break;
    case 'password':
      keyboardType = 'default';
      break;
  }
  return keyboardType;
};

const TextField = ({
  value,
  icon,
  label,
  placeholder,
  error,
  onBlur,
  onChange,
  onEndEditing,
  onFocus,
  validateOnEndEditing,
  type,
  style,
  width,
  multiline,
  editable,
  onTextInput,
  inputMode
}) => {
  const [borderColor, setBorderColor] = useState({
    borderColor: Colors.lightGray,
  });
  const inputWidth = width ? { width } : { ...containerWidth };
  const keyboardType = getKeyboardType(type);
  const _onChange = (_value) => {
    if (type === 'number') {
      if (/^\d*$/.test(_value)) {
        onChange(_value);
      }
      return;
    }
    onChange(_value);
  };

  const _onEndEditing = (event) => {
    onEndEditing(event);
    if (event.nativeEvent.text.length > 0) {
      validateOnEndEditing();
    }
  };

  const _onTextInput = (event) => {
    onTextInput(event);
  };

  const _onFocus = () => {
    setBorderColor({ borderColor: Colors.primary });
    onFocus();
  };

  const _onBlur = () => {
    setBorderColor({ borderColor: Colors.lightGray });
    onBlur();
  };

  return (
    <View style={[styles.wrapper, style.wrapper]}>
      <View style={styles.inputWrapper}>
        <View style={[inputWidth, { zIndex: 9999 }]}>
          {label && <Text style={styles.label}>{label}</Text>}
        </View>

        <TextInput
          multiline={multiline}
          editable={editable}
          style={[styles.formInput, style.input, borderColor, inputWidth]}
          autoCapitalize='none'
          secureTextEntry={type === 'password' ? true : false}
          keyboardType={keyboardType}
          value={value}
          placeholder={placeholder}
          onChangeText={_onChange}
          onBlur={_onBlur}
          onFocus={_onFocus}
          onEndEditing={_onEndEditing}
          onTextInput={_onTextInput}
          placeholderTextColor={Colors.placeholderText}
          inputMode={inputMode}
        />
        {icon !== null && icon !== undefined && (
          <View style={styles.icon}>{icon()}</View>
        )}
      </View>
      {error && (
        <Text style={[styles.errorMessage, style.error, inputWidth]}>
          {error.join(', ')}
        </Text>
      )}
    </View>
  );
};

TextField.propTypes = {
  onChange: propTypes.func,
  onBlur: propTypes.func,
  onEndEditing: propTypes.func,
  onFocus: propTypes.func,
  onTextInput: propTypes.func,
  validateOnEndEditing: propTypes.func,
  value: propTypes.string.isRequired,
  label: propTypes.oneOfType([propTypes.string, propTypes.any]),
  error: propTypes.oneOfType([propTypes.any, propTypes.string]),
  placeholder: propTypes.string,
  type: propTypes.oneOf(['text', 'number', 'password']),
  style: propTypes.object,
  width: propTypes.number,
  icon: propTypes.func,
  multiline: propTypes.bool,
  editable: propTypes.bool,
  inputMode: propTypes.string,
};

TextField.defaultProps = {
  label: null,
  error: null,
  placeholder: '',
  onChange: () => {},
  onBlur: () => {},
  onEndEditing: () => {},
  onTextInput: () => {},
  onFocus: () => {},
  validateOnEndEditing: () => {},
  type: 'text',
  style: {},
  icon: null,
  multiline: false,
  editable: true,
  inputMode: '',
};

export default TextField;
