import {StyleSheet, Dimensions, useWindowDimensions, Platform} from 'react-native';
import Constants from 'expo-constants';
import { Colors, Typography } from '../../styles';

const { statusBarHeight } = Constants;

export const useStyle = () => {
  const { width, height } = useWindowDimensions();
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'flex-start',
      flexDirection: 'column',
      backgroundColor: Colors.white,
      paddingTop: statusBarHeight + 10,
    },
    headerBar: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginHorizontal: 20,
      width: Platform.OS === 'ios' && width > height ? width - 140 : width - 40,
      marginBottom: 20,
    },
    headerTitle: {
      ...Typography.interMedium,
      color: Colors.black,
      fontSize: 20,
      lineHeight: 29,
    },
    changeView: {
      flexDirection: 'row',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: Colors.lightGray,
      paddingHorizontal: 7,
      borderRadius: 8,
    },
    changeViewIcon: {
      marginRight: 10,
    },
    changeViewText: {
      ...Typography.interRegular,
      color: Colors.black,
      fontSize: 14,
    },
    map: {
      flex: 9,
      width,
      marginBottom: 10,
    },
    openMapBtnWrapper: {
      flex: 1,
    },
    openMapBtn: {
      marginHorizontal: 20,
    },
  });

  return { styles };
};
