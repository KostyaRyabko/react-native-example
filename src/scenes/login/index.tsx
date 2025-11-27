import React, {useState, useRef, useEffect} from 'react';
import {connect} from 'react-redux';
import PropTypes from 'prop-types';
import {
    View,
    Text,
    Image,
    TouchableOpacity,
    SafeAreaView, ScrollView, Dimensions, useWindowDimensions,
} from 'react-native';

import {registerForPushNotifications} from '../../services/permisions/push';

import KeyboardAvoidingComponent from '../../components/KeyboardAvoidingComponent';
import Button from '../../components/Button';
import TextField from '../../components/TextField';

import {useStyle} from './style';
import formStyles from '../../styles/form';

import LocalizationContext from '../../context/LocalizationContext';

import withValidation from '../../hoc/withValidation';

import {authRequest} from '../../actions/auth';
import {storeData} from "../../services/localStorage";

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
        _authRequest: (value) => dispatch(authRequest(value)),
    };
};

const LoginScreen = ({
                         navigation,
                         errors,
                         disabled,
                         validateForm,
                         validateField,
                         _authRequest,
                     }) => {
    const {t, locale} = React.useContext(LocalizationContext);
    const {height, width} = useWindowDimensions();
    const isMountedRef = useRef(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [tapCount, setTapCount] = useState(1);
    const [_errors, set_Errors] = useState({});
    const {styles, textInputStyles} = useStyle();

    useEffect(() => {
        isMountedRef.current = true;
        const unsubscribe = navigation.addListener('blur', () => {
            if (isMountedRef.current) {
                setEmail('');
                setPassword('');
            }
        });
        return () => {
            isMountedRef.current = false;
            unsubscribe();
        };
    }, [navigation]);

    const submit = () => {
        const errorText = t('common.blockedNotifications');
        const isValid = validateForm({email, password}, true);

        if (isValid) {
            if (email === 'info+play_market@calypto.se' || email === 'info+app_store@calypto.se') {
                storeData('app_server', 'dev_green');
            }
            registerForPushNotifications().then(async (token) => {
                const formData = new FormData();
                formData.append('login', email);
                formData.append('password', password);
                formData.append('push_token', token);
                _authRequest(formData);
            });
        }
    };

    const resetPassword = () => navigation.navigate('ResetPasswordScreen');

    const onOptionsMenuPress = () => {
        let timeout: any;
        if (tapCount === 1) {
            timeout = setTimeout(() => {
                if (isMountedRef.current) {
                    setTapCount(1);
                }
            }, 10000);
        }

        if (isMountedRef.current) {
            setTapCount(tapCount + 1);
        }
        if (tapCount >= 4) {
            if (isMountedRef.current) {
                setTapCount(1);
            }
            if (timeout) clearTimeout(timeout);
            navigation.navigate('AppSettingsScreen');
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
        <KeyboardAvoidingComponent>
            <SafeAreaView style={styles.container}>
                <ScrollView scrollEnabled={width > height} contentContainerStyle={{flexGrow: 1}}>
                    <View>
                        <TouchableOpacity
                            style={styles.imageWrapper}
                            onPress={onOptionsMenuPress}
                        >
                            <Image
                                style={styles.image}
                                source={require('../../assets/images/logo.png')}
                            />
                        </TouchableOpacity>

                        <View style={styles.form}>
                            <View style={styles.formInner}>
                                <View>
                                    <Text style={formStyles.formLabel}>{t('login.login')}</Text>
                                    <TextField
                                        style={textInputStyles}
                                        value={email}
                                        inputMode='email'
                                        label={t('login.email')}
                                        onChange={(value) => {
                                            setEmail(value);
                                        }}
                                        error={
                                            Object.values(errors).length !== 0 && errors.email
                                                ? getTranslations(errors.email, 'email')
                                                : null
                                        }
                                        validateOnEndEditing={() => {
                                            validateField('email', email);
                                        }}
                                    />
                                </View>

                                <View>
                                    <TextField
                                        style={textInputStyles}
                                        type='password'
                                        value={password}
                                        label={t('login.password')}
                                        onChange={(value) => {
                                            setPassword(value);
                                        }}
                                        error={
                                            Object.values(errors).length !== 0 && errors.password
                                                ? getTranslations(errors.password, 'password')
                                                : null
                                        }
                                        validateOnEndEditing={() => {
                                            validateField('password', password);
                                        }}
                                    />
                                </View>

                                <TouchableOpacity style={styles.resetPass} onPress={resetPassword}>
                                    <Text style={styles.link}>{t('login.reset_password')}</Text>
                                </TouchableOpacity>
                            </View>
                            <Button
                                small
                                style={styles.button}
                                text={t('login.login')}
                                onPress={submit}
                            />
                        </View>
                    </View>
                </ScrollView>
            </SafeAreaView>
        </KeyboardAvoidingComponent>
    );
};

LoginScreen.propTypes = {
    navigation: PropTypes.object.isRequired,
    _authRequest: PropTypes.func.isRequired,
    errors: PropTypes.object.isRequired,
    disabled: PropTypes.bool.isRequired,
    validateForm: PropTypes.func.isRequired,
    validateField: PropTypes.func.isRequired,
};

const validationRules = {
    email: {
        presence: {allowEmpty: false},
        email: true,
    },
    password: {
        presence: {allowEmpty: false},
        length: {
            minimum: 6,
        },
    },
};

export default connect(
    null,
    mapDispatchToProps,
)(withValidation(LoginScreen, validationRules));
