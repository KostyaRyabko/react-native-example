import React, {useEffect, useRef, useState} from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import {SafeAreaView, View, Text, Image, Switch, Linking, useWindowDimensions} from 'react-native';

import LocalizationContext from '../../context/LocalizationContext';
import { storeLocale } from '../../locales';

import {useStyle} from './style';
import { Colors, useCommonStyle } from '../../styles';
import { startLogout, authUpdateInfo, authGetInfo } from '../../actions/auth';
import Button from '../../components/Button';
import SelectPicker from '../../components/SelectField';
import { ScrollView } from 'react-native-gesture-handler';


const mapStateToProps = (state) => {
  return {
    user: state.auth.user,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    _logout: () => dispatch(startLogout()),
    _authUpdateInfo: (value) => dispatch(authUpdateInfo(value)),
    _authGetInfo: () => dispatch(authGetInfo()),
  };
};

const items = [
  {
    label: 'Sweden',
    value: 'sv',
  },
  {
    label: 'English',
    value: 'en',
  },
];

const HomeScreen = ({ _logout, user, _authUpdateInfo, _authGetInfo }) => {
  const { height, width } = useWindowDimensions();
  const { styles } = useStyle();
  const {common} = useCommonStyle();
  const { t, locale, setLocale } = React.useContext(LocalizationContext);
  const [isEnLang, setIsEnLang] = useState(locale !== 'sv');
  const [isEnabledAll, setIsEnabledAll] = useState(false);
  const [isEnabledExpress, setIsEnabledExpress] = useState(false);
  const [isNotifyTimed, setIsNotifyTimed] = useState(false);

  const toggleLang = (lang) => {
    setIsEnLang(lang === 'en');
    setLocale(lang);
    storeLocale(lang);
  };

  useEffect(() => {
    if(user) {
      setIsEnabledAll(user.is_notify);
      setIsEnabledExpress(user.is_notify ? user.is_notify : user.is_notify_express);
      setIsNotifyTimed(user.is_notify ? user.is_notify : user.is_notify_timed);
    }
  }, [user]);

  useEffect(() => {
      _authGetInfo();
  }, []);

    const openURL = (url) => {
        Linking.canOpenURL(url)
            .then((supported) => {
                if (supported) {
                    return Linking.openURL(url);
                }
            }).catch((err) => console.error('An error occurred', err));
    };
    const onAllNotification = () => {
        const formData = new FormData();
        formData.append('is_notify', !isEnabledAll ? '1' : '0');
        formData.append('is_notify_express', '0');
        formData.append('is_notify_timed', '0');
        _authUpdateInfo(formData);
        setIsEnabledExpress(!isEnabledAll);
        setIsNotifyTimed(!isEnabledAll);
        setIsEnabledAll(!isEnabledAll);
    }


  return (
    <SafeAreaView style={styles.containerWrapper}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} enabled={width > height}>
      <View style={styles.container}>
        <Text style={{ ...common.header, textAlign: 'center', fontSize: 20 }}>
          Home
        </Text>

        <View>
          <Image
            style={styles.image}
            source={require('../../assets/images/logo.png')}
          />
        </View>

        <View style={{ width: '100%', marginLeft: 40 }}>
          <Text style={styles.text}>{user?.name}</Text>
          <Text style={styles.text}>{user?.email}</Text>
          <Text style={styles.text}>{user?.defaultLagerName}</Text>
        </View>

        <View style={styles.footer}>
          <View>
            <SelectPicker
                value={locale}
                onChange={(value) => {
                  toggleLang(value);
                }}
                style={{
                  flagStyle: {
                    paddingLeft: 40,
                  },
                }}
                items={items}
                placeholder={{
                  label: t('common.selectLanguage'),
                  color: Colors.placeholderText,
                }}
                withFlag
            />
            <View style={styles.switchContainer}>
              <Switch
                  trackColor={{ false: '#767577', true: Colors.primaryAccent }}
                  thumbColor='#f4f3f4'
                  ios_backgroundColor="#3e3e3e"
                  onValueChange={onAllNotification}
                  value={isEnabledAll}
              />
              <Text style={{ marginLeft: 10 }}>{t('common.pushNotificationAll')}</Text>
            </View>
            <View style={{ ...styles.switchContainer, marginTop: 10 }}>
              <Switch
                  trackColor={{ false: '#767577', true: Colors.primaryAccent }}
                  thumbColor='#f4f3f4'
                  ios_backgroundColor="#3e3e3e"
                  disabled={isEnabledAll}
                  onValueChange={() => {
                    const formData = new FormData();
                    formData.append('is_notify', isEnabledAll ? '1' : '0');
                    formData.append('is_notify_express', !isEnabledExpress ? '1' : '0');
                    formData.append('is_notify_timed', isNotifyTimed ? '1' : '0');
                    _authUpdateInfo(formData);
                    setIsEnabledExpress(!isEnabledExpress);
                  }}
                  value={isEnabledExpress}
              />
              <Text style={{ marginLeft: 10 }}>{t('common.pushNotificationExpress')}</Text>
            </View>
              <View style={{ ...styles.switchContainer, marginTop: 10 }}>
                  <Switch
                      trackColor={{ false: '#767577', true: Colors.primaryAccent }}
                      thumbColor='#f4f3f4'
                      ios_backgroundColor="#3e3e3e"
                      disabled={isEnabledAll}
                      onValueChange={() => {
                          const formData = new FormData();
                          formData.append('is_notify', isEnabledAll ? '1' : '0');
                          formData.append('is_notify_express', isEnabledExpress ? '1' : '0');
                          formData.append('is_notify_timed', !isNotifyTimed ? '1' : '0');
                          _authUpdateInfo(formData);
                          setIsNotifyTimed(!isNotifyTimed);
                      }}
                      value={isNotifyTimed}
                  />
                  <Text style={{ marginLeft: 10 }}>{t('common.pushNotificationTimed')}</Text>
              </View>
          </View>

          {/* <View style={styles.lang}>
            <View style={styles.langWrapper}>
              <RadioButton
                style={styles.checkbox}
                value={!isEnLang}
                onChange={() => {
                  toggleLang('sv');
                }}
              />
              <Image source={require('../../assets/images/sv_lang.png')} />
            </View>
            <View style={styles.langWrapper}>
              <RadioButton
                style={styles.checkbox}
                value={isEnLang}
                onChange={() => {
                  toggleLang('en');
                }}
              />
              <Image source={require('../../assets/images/en_lang.png')} />
            </View>
          </View> */}

            <View>
                <Button
                    style={{ marginTop: 15 }}
                    small
                    theme='primary'
                    text={t('common.logout')}
                    onPress={() => {
                        _logout();
                    }}
                />
                <Button
                    style={{ marginBottom: -5, marginTop: -25, borderWidth: 0 }}
                    small
                    theme='outline'
                    text={t('common.confidentialityPolicy')}
                    onPress={() => openURL('https://cotsverige.se/allmanna-villkor/')}
                />
            </View>
        </View>
      </View>
      </ScrollView>
    </SafeAreaView>
  );
};

HomeScreen.propTypes = {
  _logout: PropTypes.func.isRequired,
  _setEnableNotification: PropTypes.func,
  _authUpdateInfo: PropTypes.func,
    _authGetInfo: PropTypes.func,
  user: PropTypes.object,
};

export default connect(mapStateToProps, mapDispatchToProps)(HomeScreen);
