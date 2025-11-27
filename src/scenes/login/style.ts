import {StyleSheet, Dimensions, useWindowDimensions, Platform} from 'react-native';
import Constants from 'expo-constants';
import { Colors, Typography, Spaces } from '../../styles';

const { statusBarHeight } = Constants;

export const useStyle = () => {
  const { height, width } = useWindowDimensions();
  const paddingBottom = 20;
  const paddingTop = statusBarHeight + 38;

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingBottom,
      backgroundColor: Colors.white,
      paddingTop,
      width,
    },
    imageWrapper: {
      width: width,
    },
    image: {
      width: (width - 54),
      height: 120,
      resizeMode: 'contain',
      marginTop: 34,
      marginBottom: 54,
      marginHorizontal: 37,
    },
    form: {
      height: height > width ? (height - 120 - paddingBottom - paddingTop - 54 - 34) : height,
      marginBottom: 10,
      flexDirection: 'column',
      justifyContent: 'space-between',
      marginHorizontal: 20,
      width: Platform.OS === 'ios' && width > height ? width - 140 : width - 40,
    },
    formInner: {
      paddingHorizontal: 8,
    },
    resetPass: {
      flexDirection: 'row',
      justifyContent: 'flex-end',
    },
    link: {
      ...Typography.interRegular,
      fontSize: 15,
      lineHeight: 25,
      textAlign: 'center',
      color: Colors.primary,
    },
    button: {
      marginBottom: 0,
    },
    loading: {
      position: 'absolute',
      zIndex: 22,
      alignItems: 'center',
      justifyContent: 'center',
      top: 0,
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: Colors.bgOpacity,
    },
  });

  const textInputStyles = StyleSheet.create({
    input: {
    },
    wrapper: {
      marginBottom: 25,
    }
  });

  return { styles, textInputStyles };

}
