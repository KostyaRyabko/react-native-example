import React from 'react';
import PropTypes from 'prop-types';
import {
  StyleSheet, View, Text, TouchableOpacity,
} from 'react-native';
import { Colors, Typography } from '../styles';
import { FontAwesome } from '@expo/vector-icons';

const styles = StyleSheet.create({
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  labelText: {
    ...Typography.interRegular,
    color: Colors.gray,
    fontSize: 18,
    lineHeight: 28,
  },
  selectedItemLabel: {
    color: Colors.darkBlue,
  },
  circle: {
    height: 20,
    width: 20,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: Colors.lightGray,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkedCircle: {
    width: 14,
    height: 14,
    borderRadius: 7,
    backgroundColor: Colors.red,
  },
  dotCheck: {
    width: 13,
    height: 13,
    borderRadius: 25,
    backgroundColor: Colors.primary,
  },
});

const RadioButton = ({
  value, onChange, style,
}) => {

  return (
    <View style={styles.buttonContainer}>
      <TouchableOpacity
        style={[styles.circle,
          value ? {backgroundColor: Colors.white, borderColor: Colors.primary} : {},
          style
        ]}
        onPress={() => {
          onChange();
        }}
      >
        { value && (
        <View style={styles.dotCheck}></View>
        ) }
      </TouchableOpacity>
    </View>
  );
};

RadioButton.propTypes = {
  value: PropTypes.bool.isRequired,
  onChange: PropTypes.func.isRequired,
  style: PropTypes.object,
};

RadioButton.defaultProps = {
  style: {},
};

export default RadioButton;
