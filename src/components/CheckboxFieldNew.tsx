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
    height: 20,
    width: 20,
  },
  checkboxText: {
    // ...Typography.interRegular,
    color: Colors.primary,
    fontSize: 16,
    fontWeight: '400',
    marginLeft: 2,
    lineHeight: 24
  },
  checkboxDesc: {
    // ...Typography.interRegular,
    color: Colors.primary,
    fontSize: 16,
    fontWeight: '400',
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
        uncheckedColor="#F00"
        checkedColor={Colors.primary}
        checkedIcon={
          <Ionicons
            name='ios-checkbox'
            size={20}
            color={Colors.primaryAccent}
          />
        }
        uncheckedIcon={
          <MaterialCommunityIcons
            name='checkbox-blank-outline'
            size={20}
            color='black'
          />
        }
      />
      {label !== '' && <Text style={[styles.checkboxText, labelStyle, {color: Colors.primary}]}>{label}</Text>}
      {description !== '' && (
        <Text style={{...styles.checkboxDesc, color: Colors.primary}}>{description}</Text>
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



// import * as React from "react";
// import { CheckBox } from "@rneui/base";

// export default () => {
//   const [checked, setChecked] = React.useState(false);
//   return (
//       <CheckBox
//           checked={checked}
//           checkedColor="#0F0"
//           checkedTitle="Great!"
//           containerStyle={{ width: "75%" }}
//           onIconPress={() => setChecked(!checked)}
//           onLongIconPress={() =>
//               console.log("onLongIconPress()")
//           }
//           onLongPress={() => console.log("onLongPress()")}
//           onPress={() => console.log("onPress()")}
//           size={30}
//           textStyle={{}}
//           title="Check for Awesomeness"
//           titleProps={{}}
//           uncheckedColor="#F00"
//       />
//   );
// }