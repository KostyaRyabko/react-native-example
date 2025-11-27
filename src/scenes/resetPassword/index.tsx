import React, { useState } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { View, Text, Image, ScrollView, TouchableOpacity } from 'react-native';
import { Entypo } from '@expo/vector-icons';

import KeyboardAvoidingComponent from '../../components/KeyboardAvoidingComponent';
import Button from '../../components/Button';
import TextField from '../../components/TextField';

import { Colors } from '../../styles';
import {useStyle} from './style';
import formStyles from '../../styles/form';

import LocalizationContext from '../../context/LocalizationContext';

import withValidation from '../../hoc/withValidation';

import { resetPassword, successResetPassword } from '../../actions/auth';
import NotifyModal from "../../components/NotifyModal";
import * as NavigationService from "../../services/NavigationService";

const translatedErrors = {
  email: [
    {
      before: "Email can't be blank",
      after: 'E-postmeddelandet kan inte vara tomt',
    },
    {
      before: 'Email is not a valid email',
      after: 'E-post är inte ett giltigt e-postmeddelande',
    },
    {
      before: 'Field is not a valid email',
      after: 'Fältet är inte giltigt e-postmeddelande',
    },
  ],
  password: [
    {
      before: "Password can't be blank",
      after: 'Lösenordet kan inte vara tomt',
    },
    {
      before: 'Password is too short (minimum is 6 characters)',
      after: 'Lösenordet är för kort (minst 6 tecken)',
    },
  ],
};

const mapDispatchToProps = (dispatch) => {
  return {
    _resetPassword: (value) => dispatch(resetPassword(value)),
    _successResetPassword: (value) => dispatch(successResetPassword(value)),
  };
};

const mapStateToProps = (state: any) => {
  return {
    success: state.auth.success,
  };
};

const ResetPasswordScreen = ({
  navigation,
  errors,
  disabled,
  validateForm,
  validateField,
  _resetPassword,
  _successResetPassword,
  success
}) => {
  const {styles} = useStyle();
  const { t } = React.useContext(LocalizationContext);
  const [email, setEmail] = useState('');

  const submit = () => {
    const isValid = validateForm({ email }, true);
    if (isValid) {
      const formData = new FormData();
      formData.append('email', email);
      _resetPassword(formData);
    }
  };

  const getTranslations = (_errors, key) => {
    const tempArr = [];

    _errors.forEach((value, i) => {
      translatedErrors[key].forEach((_value) =>
        _value.before === value ? tempArr.push(_value.after) : value,
      );
    });
    return tempArr;
  };

  return (
      <>
        <NotifyModal
            title=''
            text={t('reset_password.success_reset')}
            visible={success}
            onCloseModal={() => {
              _successResetPassword(false);
              NavigationService.navigate('LoginScreen');
            }}
        />
        <KeyboardAvoidingComponent>
          <View style={styles.container}>
            <View>
              <View style={styles.backWrapper}>
                <TouchableOpacity
                    style={[styles.backBtn, styles.mh20]}
                    onPress={() => navigation.goBack()}
                >
                  <Entypo
                      name='arrow-long-left'
                      size={30}
                      color={Colors.placeholderText}
                  />
                </TouchableOpacity>
              </View>

              <Image
                  style={styles.image}
                  source={require('../../assets/images/logo.png')}
              />
            </View>

            <View style={styles.form}>
              <ScrollView bounces={false}>
                <View style={styles.formInner}>
                  <Text style={formStyles.formLabel}>
                    {t('reset_password.reset_password')}
                  </Text>

                  <TextField
                      value={email}
                      onChange={(val) => setEmail(val)}
                      placeholder={t('reset_password.enter_email')}
                      error={
                        Object.values(errors).length !== 0 && errors.email
                            ? getTranslations(errors.email, 'email')
                            : null
                      }
                      validateOnEndEditing={() => {
                        validateField('emal', email);
                      }}
                  />
                </View>

                <Button
                    style={styles.button}
                    text={t('reset_password.send')}
                    onPress={submit}
                />
              </ScrollView>
            </View>
          </View>
        </KeyboardAvoidingComponent>
      </>
  );
};

ResetPasswordScreen.propTypes = {
  navigation: PropTypes.object.isRequired,
  _resetPassword: PropTypes.func.isRequired,
  _successResetPassword: PropTypes.func.isRequired,
  errors: PropTypes.object.isRequired,
  disabled: PropTypes.bool.isRequired,
  success: PropTypes.bool.isRequired,
  validateForm: PropTypes.func.isRequired,
  validateField: PropTypes.func.isRequired,
};

const validationRules = {
  email: {
    presence: { allowEmpty: false },
    email: true,
  },
};

export default connect(
    mapStateToProps,
  mapDispatchToProps,
)(withValidation(ResetPasswordScreen, validationRules));
