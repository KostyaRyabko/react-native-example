import React, { useState, useEffect, useRef } from 'react';
import propTypes from 'prop-types';
import { SafeAreaView, TouchableOpacity, View, Text } from 'react-native';
import { Entypo } from '@expo/vector-icons';

import KeyboardAvoidingComponent from '../../components/KeyboardAvoidingComponent';
import RadioButton from '../../components/RadioButton';
import Button from '../../components/Button';

import {useStyle} from './style';
import { Colors } from '../../styles';

import { getData, storeData } from '../../services/localStorage';

const AppSettingsScreen = ({ navigation }) => {
  const isMountedRef = useRef(null);
  const [serverValue, setServerValue] = useState('prod');
  const { styles } = useStyle();

  useEffect(() => {
    isMountedRef.current = true;
    if (isMountedRef.current) {
      getData('app_server').then((appServer) => {
        if (appServer !== null) {
          setServerValue(appServer);
        }
      });
    }
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const submitForm = () => {
    storeData('app_server', serverValue);
    navigation.navigate('LoginScreen');
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingComponent>
        <View>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => {
              navigation.navigate('LoginScreen');
            }}
          >
            <Entypo
              name='arrow-long-left'
              size={20}
              color={Colors.placeholderText}
            />
          </TouchableOpacity>

          <Text style={styles.title}>Server</Text>

          <View style={styles.item}>
            <RadioButton
              style={styles.checkbox}
              value={serverValue === 'prod'}
              onChange={() => {
                setServerValue('prod');
              }}
            />
            <Text style={styles.label}>prod</Text>
          </View>

          <View style={styles.item}>
            <RadioButton
              style={styles.checkbox}
              value={serverValue === 'dev'}
              onChange={() => {
                setServerValue('dev');
              }}
            />
            <Text style={styles.label}>dev</Text>
          </View>

          <View style={styles.item}>
            <RadioButton
                style={styles.checkbox}
                value={serverValue === 'dev_green'}
                onChange={() => {
                  setServerValue('dev_green');
                }}
            />
            <Text style={styles.label}>dev green</Text>
          </View>

          <View style={styles.item}>
            <RadioButton
                style={styles.checkbox}
                value={serverValue === 'qa'}
                onChange={() => {
                  setServerValue('qa');
                }}
            />
            <Text style={styles.label}>qa</Text>
          </View>

          <View style={styles.item}>
            <RadioButton
                style={styles.checkbox}
                value={serverValue === 'stage'}
                onChange={() => {
                  setServerValue('stage');
                }}
            />
            <Text style={styles.label}>stage</Text>
          </View>

          <Button style={styles.button} text='Save' onPress={submitForm} />
        </View>
      </KeyboardAvoidingComponent>
    </SafeAreaView>
  );
};

AppSettingsScreen.propTypes = {
  navigation: propTypes.object.isRequired,
};

export default AppSettingsScreen;
