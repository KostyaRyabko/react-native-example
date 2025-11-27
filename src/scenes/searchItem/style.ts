import {StyleSheet, Dimensions, useWindowDimensions} from 'react-native';
import Constants from 'expo-constants';
import { Colors, Typography, Spaces } from '../../styles';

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
      backgroundColor: Colors.white,
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginHorizontal: Spaces.containerMarginHorizontal + 10,
    },
    checkboxWrapper: {
      marginRight: 15,
    },
    checkbox: {
      marginRight: 6,
    },
    searchTypes: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
      marginHorizontal: Spaces.containerMarginHorizontal + 10,
    },
    searchContainer: {
      marginTop: 20,
    },
    searchItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginHorizontal: Spaces.containerMarginHorizontal + 10,
      borderWidth: 1,
      borderColor: Colors.lightGray,
      padding: 10,
      marginBottom: 10,
      borderRadius: 5,
    },
    statusCheck: {
      borderWidth: 1,
      borderColor: Colors.darkGray,
      borderRadius: 25,
      width: 25,
      height: 25,
      justifyContent: 'center',
      alignItems: 'center',
      marginRight: 10,
    },
    itemData: {
      flexDirection: 'column',
      width: width - 130,
      marginRight: 10,
    },
    itemDataInner: {
      flexDirection: 'row',
    },
    rowBlock: {
      flexDirection: 'row',
      alignItems: 'center',
      marginLeft: 20, 
      gap: 15,
    },

    typeIcon: {
      borderWidth: 1,
      borderColor: Colors.darkGray,
      borderRadius: 25,
      width: 25,
      height: 25,
      justifyContent: 'center',
      alignItems: 'center',
    },
    typeIconText: {
      color: Colors.darkGray,
    },
    dataCount: {
      ...Typography.interRegular,
      color: Colors.black,
      fontSize: 12,
      marginRight: 10,
    },
    itemName: {
      ...Typography.interRegular,
      color: Colors.black,
      fontSize: 14,
      marginBottom: 3,
    },
    mh20: {
      marginHorizontal: 20,
      marginTop: 30,
    },
    noResult: {
      ...Typography.interRegular,
      fontSize: 15,
      lineHeight: 22,
      color: Colors.black,
    },
    headerTitle: {
      ...Typography.interMedium,
      color: Colors.black,
      fontSize: 20,
      lineHeight: 29,
    },
  });

  return { styles };
}
