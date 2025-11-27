import React from 'react';
import PropTypes from 'prop-types';
import {
  KeyboardAvoidingView, Platform,
} from 'react-native';

const KeyboardAvoidingComponent = ({
  children,
}) => {
  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS == "ios" ? "padding" : "height"}
    >
      {children}
    </KeyboardAvoidingView>
  );
};

KeyboardAvoidingComponent.propTypes = {
  children: PropTypes.element.isRequired,
};

export default KeyboardAvoidingComponent;
