import {StyleSheet, Dimensions, useWindowDimensions} from 'react-native';
import Constants from 'expo-constants';
import { Colors, Typography } from '../../styles';

const { statusBarHeight } = Constants;

export const useStyle = () => {
  const { height, width } = useWindowDimensions();
  let wFontSize = width < 400 ? 14 : 15;
  let fontSize = height < 700 ? 14 : wFontSize;

  const styles = StyleSheet.create({
    containerWrapper: {
      flex: 1,
      backgroundColor: Colors.white,
      paddingTop: statusBarHeight + 10,
    },
    container: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'flex-start',
      backgroundColor: Colors.white,
    },
    contentWrapper: {
      flex: 6,
      flexDirection: 'column',
      justifyContent: 'space-between',
      alignItems: 'center',
    },
    image: {
      width: 200,
      height: 200,
      resizeMode: 'contain',
      marginVertical: 30,
    },
    comingSoon: {
      ...Typography.interRegular,
      fontSize: 18,
      textAlign: 'center',
    },
    title: {
      ...Typography.interMedium,
      marginHorizontal: 20,
      textAlign: 'center',
      color: Colors.black,
      fontSize: height < 700 ? 26 : 30,
      lineHeight: height < 700 ? 25 : 36,
      marginBottom: 9,
    },
    subtitle: {
      ...Typography.interRegular,
      marginHorizontal: 20,
      textAlign: 'center',
      color: Colors.text,
      fontSize,
      lineHeight: 27,
      marginBottom: 28,
    },
    sliderFooter: {
      flex: 2,
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'flex-end',
    },
    button: {
      // marginBottom: 20,
    },

    lang: {
      flexDirection: 'row',
      marginBottom: 15,
    },
    langWrapper: {
      height: 56,
      width: 56,
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginRight: 30,
    },
    checkbox: {
      marginRight: 10,
    },
    footer: {
      flexDirection: 'column',
      justifyContent: 'space-between',
      alignItems: 'center',
      flex: 1,
    },
    switchContainer: {
      flexDirection: 'row',
      alignItems: 'center',
      width: width * 0.8
    },
    text: {
      ...Typography.interRegular,
      // color: Colors.text,
      // fontSize: 15,
      textAlign: 'left',
      marginBottom: 10
    }
  });

  return { styles };
};
