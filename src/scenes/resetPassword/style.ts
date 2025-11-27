import {StyleSheet, Dimensions, useWindowDimensions} from 'react-native';
import Constants from 'expo-constants';
import { Colors, Typography, Spaces } from '../../styles';

const { statusBarHeight } = Constants;

const paddingBottom = 20;
const paddingTop = statusBarHeight + 15;

export const useStyle = () => {
  const { height, width } = useWindowDimensions();
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingBottom,
      backgroundColor: Colors.white,
      paddingTop,
    },
    backWrapper: {
      width: '100%',
      flexDirection: 'row',
      justifyContent: 'flex-start',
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
    mh20: {
      marginHorizontal: 20,
    },
    image: {
      width: width - 74,
      height: 120,
      resizeMode: 'contain',
      marginBottom: 20,
      marginHorizontal: 37,
    },
    form: {
      height: height - 120 - paddingBottom - paddingTop - 20 - 48 - 24,
      flexDirection: 'column',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginHorizontal: Spaces.containerMarginHorizontal + 10,
    },
    formInner: {
      flex: 6,
      justifyContent: 'center',
    },
    linksWrapper: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    link: {
      ...Typography.interRegular,
      fontSize: 15,
      lineHeight: 25,
      textAlign: 'center',
      color: Colors.primary,
    },
    terms: {
      marginBottom: 16,
    },
    button: {
      marginBottom: 0,
    },
  });

  return { styles };
};
