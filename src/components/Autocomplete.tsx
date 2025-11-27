import React, { useState } from 'react';
import propTypes from 'prop-types';
import {
  StyleSheet,
  Dimensions,
  TextInput,
  Text,
  View,
  FlatList,
  TouchableOpacity, useWindowDimensions, Platform,
} from 'react-native';
import { Colors, Typography, errorMessage, containerWidth } from '../styles';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { ScrollView } from 'react-native-gesture-handler';


const useStyle = (window) => {
  const styles = StyleSheet.create({
    inputWrapper: {
      position: 'relative',
      alignItems: 'center',
    },
    formInput: {
      ...Typography.interRegular,
      ...containerWidth,
      height: 45,
      borderWidth: 1,
      borderRadius: 4,
      borderColor: Colors.lightGray,
      backgroundColor: Colors.white,
      color: Colors.darkGray,
      textDecorationLine: 'none',
      fontSize: 14,
      lineHeight: 20,
      paddingHorizontal: 16,
      paddingVertical: 10,
      paddingRight: 40,
    },
    errorMessage: {
      ...errorMessage,
      marginTop: 7,
    },
    icon: {
      position: 'absolute',
      top: 5,
      right: 5,
    },
    searchDropbox: {
      marginTop: 5,
      minHeight: 50,
      maxHeight: 160,
      width: Platform.OS === 'ios' && window.width > window.height ? window.width - 140 : window.width - 40,
      zIndex: 999999,
      backgroundColor: Colors.white,
      borderRadius: 10,
      shadowColor: Colors.black,
      shadowOffset: {
        width: 0,
        height: 0,
      },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      padding: 10,
      elevation: 5,
    },
    wrapper: {
      marginBottom: 16,
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
    },
    searchResultItem: {
      paddingVertical: 7,
      borderBottomWidth: 1,
      borderColor: Colors.grayBg,
      flexDirection: 'row',
      alignItems: 'center',
    },
    searchResultItemText: {
      ...Typography.interRegular,
      fontSize: 13,
      lineHeight: 21,
      color: Colors.black,
      width: window.width - 90,
    },
  });
  return { styles };
};

const Autocomplete = ({
  value,
  items,
  error,
  placeholder,
  onBlur,
  onChange,
  onItemSelect,
  onEndEditing,
  onFocus,
  validateOnEndEditing,
  style,
  width,
  showList,
  editable = true,
}) => {
  const [borderColor, setBorderColor] = useState({
    borderColor: Colors.lightGray,
  });
  const window = useWindowDimensions();
  const { styles } = useStyle(window);
  const inputWidth = width ? { width } : { ...containerWidth };
  const searchDropboxWidth = width
    ? { width: parseInt(width) - 10 }
    : { width: window.width - 50 };
  const _onChange = (_value) => {
    onChange(_value);
  };

  const _onEndEditing = (event) => {
    onEndEditing();
    if (event.nativeEvent.text.length > 0) {
      validateOnEndEditing();
    }
  };

  const _onFocus = () => {
    setBorderColor({ borderColor: Colors.primary });
    onFocus();
  };

  const _onBlur = () => {
    setBorderColor({ borderColor: Colors.lightGray });
    onBlur();
  };

  const onSearchResultSelect = (item) => {
    onItemSelect(item);
  };

  const list = () => {
    return items.map((item) => {
      return (
        <TouchableOpacity
          key={item.value}
          style={styles.searchResultItem}
          onPress={() => {
            onSearchResultSelect(item);
          }}
        >
          <Text numberOfLines={1} style={styles.searchResultItemText}>
            {item.label}
          </Text>
        </TouchableOpacity>
      );
    });
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.inputWrapper}>
        <View style={[inputWidth]}>
          <TextInput
            style={[styles.formInput, style.input, borderColor, inputWidth]}
            editable={editable}
            autoCapitalize='none'
            secureTextEntry={false}
            keyboardType='visible-password'
            value={value}
            onChangeText={_onChange}
            onBlur={_onBlur}
            onFocus={_onFocus}
            onEndEditing={_onEndEditing}
            placeholder={placeholder}
            placeholderTextColor={Colors.placeholderText}
          />
          <View style={styles.icon}>
            <MaterialCommunityIcons
              name='menu-down'
              size={32}
              color={Colors.darkGray}
            />
          </View>
        </View>
      </View>
      {items.length > 0 && showList && (
        <View style={[styles.searchDropbox, searchDropboxWidth]}>
          <ScrollView bounces={false}>{list()}</ScrollView>
        </View>
      )}

      {error && (
        <Text style={[styles.errorMessage, style.error, inputWidth]}>
          {error.join(', ')}
        </Text>
      )}
    </View>
  );
};

Autocomplete.propTypes = {
  onChange: propTypes.func.isRequired,
  onItemSelect: propTypes.func.isRequired,
  onBlur: propTypes.func,
  onEndEditing: propTypes.func,
  onFocus: propTypes.func,
  validateOnEndEditing: propTypes.func,
  value: propTypes.string.isRequired,
  items: propTypes.array.isRequired,
  error: propTypes.oneOfType([propTypes.any, propTypes.string]),
  placeholder: propTypes.string,
  style: propTypes.object,
  width: propTypes.number,
  showList: propTypes.bool,
  editable: propTypes.bool,
};

Autocomplete.defaultProps = {
  error: null,
  onBlur: () => {},
  onItemSelect: () => {},
  onEndEditing: () => {},
  onFocus: () => {},
  validateOnEndEditing: () => {},
  style: {},
  placeholder: '',
  showList: true,
  editable: true,
};

export default Autocomplete;
