import { StyleSheet, Dimensions } from 'react-native';
import Constants from 'expo-constants';
import * as Colors from './colors';
import * as Typography from './typography';
import * as Spaces from './spaces';

const formStyles = StyleSheet.create({
  formLabel: {
    ...Typography.interRegular,
    color: Colors.black,
    fontSize: 20,
    lineHeight: 29,
    marginBottom: 23,
  },
});

export default formStyles;
