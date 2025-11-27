import {StyleSheet, Dimensions, useWindowDimensions} from 'react-native';
import Constants from 'expo-constants';

import { Colors, Typography, Spaces } from '../../styles';

const { statusBarHeight } = Constants;

export const useStyle = () => {
  const { height, width } = useWindowDimensions();
  let wFontSize = width < 400 ? 14 : 15;
  let fontSize = height < 700 ? 14 : wFontSize;

  const styles = StyleSheet.create({
    block: {
      marginTop: 5,
    },
    containerWrapper: {
      flex: 1,
      backgroundColor: Colors.white,
      paddingTop: statusBarHeight + 10,
    },
    container: {
      flex: 1,
      backgroundColor: Colors.white,
      marginHorizontal: Spaces.containerMarginHorizontal + 10,
    },
    headerNav: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 20,
      marginTop: 2,
    },
    header: {
      marginBottom: 10,
    },
    itemName: {
      ...Typography.interRegular,
      color: Colors.black,
      fontSize: 20,
      marginBottom: 3,
    },
    itemObject: {
      ...Typography.interRegular,
      color: Colors.black,
      fontSize: 14,
      marginBottom: 3,
    },
    tabs: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
      marginBottom: 20,
    },
    tab: {
      marginRight: 10,
      paddingVertical: 5,
      paddingHorizontal: 15,
      backgroundColor: Colors.primaryAccent,
      borderRadius: 10,
    },
    tabActive: {
      backgroundColor: Colors.primary,
    },
    tabText: {
      ...Typography.interRegular,
      color: Colors.white,
      fontSize: 14,
    },
    headerBtn: {
      borderWidth: 1,
      borderColor: Colors.lightGray,
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 8,
    },
    select: {
      marginBottom: 16,
    },
  });

  return { styles };
};
