import React from 'react';
import Constants from 'expo-constants';
import PropTypes from 'prop-types';
import {
  StyleSheet, View, ActivityIndicator,
} from 'react-native';
import { Colors } from '../styles';
import Button from './Button';

const { statusBarHeight } = Constants;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: statusBarHeight + 10,
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#fff',
    opacity: .8,
  },
});

const AppLoading = ({ visible, onClose, withCancel }) => {
  return (
    <View style={visible ? styles.container : { display: 'none' }}>
      <View style={{ flex: 2, alignItems: 'center', justifyContent: 'center'}}>
        <ActivityIndicator
          size="large"
          color={Colors.darkBlue}
        />
      </View>
      {withCancel && (
        <Button
          theme="danger"
          style={{ marginBottom: 50 }}
          text="Avbryt"
          onPress={onClose}
        />
      )}
    </View>
  );
};

AppLoading.propTypes = {
  visible: PropTypes.bool,
  onClose: PropTypes.func,
  withCancel: PropTypes.bool,
};

AppLoading.defaultProps = {
  visible: false,
  onClose: () => {},
  withCancel: true,
};

export default AppLoading;
