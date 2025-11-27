import {StyleSheet, Dimensions, useWindowDimensions, Platform} from 'react-native';
import Constants from 'expo-constants';
import { Colors, Typography } from '../../styles';

const { statusBarHeight } = Constants;

export const orderListStyle = () => {
  const { height, width } = useWindowDimensions();
  const styles = StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'flex-start',
      justifyContent: 'space-between',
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
    buttons: {
      flexDirection: 'row',
    },
    
    changeView: {
      flexDirection: 'row',
      alignItems: 'center',
      marginLeft: 20,
    },
    changeViewText: {
      ...Typography.interRegular,
      color: Colors.black,
      fontSize: 14,
    },
    contentWrapper: {
      flex: 5,
      flexDirection: 'column',
      justifyContent: 'flex-start',
      width,
    },
    contentCalendarWrapper: {
      flex: 5,
      flexDirection: 'column',
      justifyContent: 'flex-start',
      width: width > height ? '90%' : '100%',
    },
    title: {
      ...Typography.interRegular,
      color: Colors.black,
      fontSize: 24,
      lineHeight: 30,
    },
    mh20: {
      marginHorizontal: 20,
    },
    noResult: {
      fontSize: 12,
      color: Colors.primary,
      fontWeight: '600',
    },
    noOrdersContainer: {
      height: '700%',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'white',
      marginBottom: 8,
      marginHorizontal: 20,
      borderRadius: 8
    },
    itemRow: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
      alignItems: 'center',
      marginHorizontal: 20,
      width: Platform.OS === 'ios' && width > height ? width - 140 : width - 40,
      flexWrap: 'wrap',
      padding: 10,
      borderWidth: 1,
      borderColor: Colors.lightGray,
      marginBottom: 10,
      borderRadius: 8,
    },
    itemIcon: {
      marginRight: 15,
    },
    itemId: {
      ...Typography.interRegular,
      fontSize: width < 400 ? 11 : 13,
      color: Colors.black,
      marginRight: 15,
      width: width < 400 ? 40 : 50,
    },
    itemDate: {
      ...Typography.interRegular,
      fontSize: width < 400 ? 10 : 12,
      color: Colors.black,
      marginRight: 15,
      width: 70,
    },
    itemIdWrapper: {
      flexDirection: 'column',
      width: width < 400 ? 45 : 60,
      marginRight: 5,
    },
    itemData: {
      flexDirection: 'column',
      marginRight: 10,
      width: width < 400 ? width - 40 - 150 : width - 40 - 160,
    },
    itemListData: {
      flexDirection: 'column',
      marginRight: 10,
      width: width < 400 ? width - 40 - 155 : width - 40 - 170,
    },
    itemName: {
      ...Typography.interRegular,
      fontSize: width < 400 ? 11 : 13,
      color: Colors.black,
    },
    itemCustomerName: {
      ...Typography.interRegular,
      fontSize: width < 400 ? 11 : 13,
      color: Colors.black,
    },
    itemPositionsWrapper: {
      width: 30,
      height: 30,
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: Colors.lightGray,
      borderRadius: 50,
    },
    itemPositions: {
      ...Typography.interRegular,
      fontSize: 13,
      color: Colors.darkGray,
    },
    tabs: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
      flexWrap: 'wrap',
      marginBottom: 20,
      marginHorizontal: 20,
      width: Platform.OS === 'ios' && width > height ? width - 140 : width - 40,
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
      fontSize: 12,
    },
    calendarWrapper: {
      marginBottom: 10,
    },
  });

  return { styles };
};
