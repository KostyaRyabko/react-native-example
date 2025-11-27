import React from 'react';
import propTypes from 'prop-types';
import { CheckBox } from 'react-native-elements';
import {
  StyleSheet,
  View,
  Text,
  TouchableWithoutFeedback,
  TouchableOpacity,
} from 'react-native';
import { Colors, Typography, errorMessage } from '../styles';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';

const styles = StyleSheet.create({
  checkbox: {
    padding: 0,
    margin: 0,
    justifyContent: 'center',
    alignItems: 'center',
    height: 25,
    width: 25,
  },
  checkboxText: {
    ...Typography.interRegular,
    color: Colors.black,
    fontSize: 15,
    marginLeft: 2,
  },
  checkboxDesc: {
    ...Typography.interRegular,
    color: Colors.darkGray,
    fontSize: 14,
    marginBottom: 7,
  },
  errorMessage: {
    ...errorMessage,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  disabled: {
    opacity: 0.5,
  },
});

const CheckboxField = ({
  value,
  label,
  error,
  onChange,
  description,
  style,
  wrapperStyle,
  labelStyle,
  disabled,
}) => {
  const onClick = () => {
    if (!disabled) {
      onChange(!value);
    }
  };

  return (
    <View style={[styles.row, wrapperStyle, disabled ? styles.disabled : {}]}>
      <CheckBox
        Component={disabled ? TouchableWithoutFeedback : TouchableOpacity}
        containerStyle={[styles.checkbox, style]}
        onPress={onClick}
        checked={value}
        checkedColor={Colors.primary}
        checkedIcon={
          <Ionicons
            name='ios-checkbox'
            size={24}
            color={Colors.primaryAccent}
          />
        }
        uncheckedIcon={
          <MaterialCommunityIcons
            name='checkbox-blank-outline'
            size={24}
            color='black'
          />
        }
      />
      {label !== '' && <Text style={[styles.checkboxText, labelStyle]}>{label}</Text>}
      {description !== '' && (
        <Text style={styles.checkboxDesc}>{description}</Text>
      )}
      {error && <Text style={styles.errorMessage}>{error.join(', ')}</Text>}
    </View>
  );
};

CheckboxField.propTypes = {
  value: propTypes.bool.isRequired,
  onChange: propTypes.func.isRequired,
  error: propTypes.oneOfType([propTypes.any, propTypes.string]),
  label: propTypes.string,
  description: propTypes.string,
  style: propTypes.object,
  wrapperStyle: propTypes.object,
  labelStyle: propTypes.object,
  disabled: propTypes.bool,
};

CheckboxField.defaultProps = {
  error: null,
  label: '',
  description: '',
  style: {},
  wrapperStyle: {},
  disabled: false,
};

export default CheckboxField;
