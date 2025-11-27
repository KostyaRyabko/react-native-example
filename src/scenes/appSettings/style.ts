import {StyleSheet, Dimensions, useWindowDimensions} from 'react-native';
import Constants from 'expo-constants';
import { Colors, Typography, Spaces } from '../../styles';

const { statusBarHeight } = Constants;

export const useStyle = () => {
  const { height, width } = useWindowDimensions();
  const paddingBottom = 20;
  const paddingTop = statusBarHeight + 15;

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingBottom,
      backgroundColor: Colors.white,
      paddingTop,
    },
    backBtn: {
      borderRadius: 12,
      height: width < 400 ? 40 : 48,
      width: width < 400 ? 40 : 48,
      backgroundColor: Colors.grayBg,
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: width < 400 ? 10 : 24,
    },
    item: {
      marginBottom: 10,
      flexDirection: 'row',
    },
    title: {
      ...Typography.interRegular,
      color: Colors.black,
      fontSize: 20,
      marginBottom: 10,
    },
    checkbox: {
      marginBottom: 0,
      marginRight: 10,
    },
    label: {
      ...Typography.interRegular,
      color: Colors.text,
      fontSize: 14,
    },
  });

  return { styles };
};
