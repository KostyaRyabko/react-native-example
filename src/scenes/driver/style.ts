import {StyleSheet, Dimensions, Platform, useWindowDimensions} from 'react-native';
import Constants from 'expo-constants';
import { Colors, Typography } from '../../styles';

const { statusBarHeight } = Constants;

export const driverStyle = () => {
  const { height, width } = useWindowDimensions();
  const commonStyles = StyleSheet.create({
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
      marginBottom: 10,
      paddingBottom: 10,
      flex: 0.5,
      borderBottomWidth: 1,
      borderBottomColor: Colors.weakGray,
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
      borderColor: Colors.lightGray,
    },
    changeViewText: {
      ...Typography.interRegular,
      color: Colors.black,
      fontSize: 14,
    },
    title: {
      ...Typography.interRegular,
      color: Colors.black,
      fontSize: 24,
      lineHeight: 30,
    },
    subTitle: {
      ...Typography.interRegular,
      color: Colors.black,
      fontSize: 24,
      lineHeight: 30,
      marginHorizontal: 20,
      marginBottom: 10,
    },
    mh20: {
      marginHorizontal: 20,
    },
    noResult: {
      ...Typography.interRegular,
      fontSize: 15,
      lineHeight: 22,
      color: Colors.text,
    },
    itemRow: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
      alignItems: 'center',
      marginHorizontal: 20,
      width: Platform.OS === 'ios' && width > height ? width - 140 : width - 40,
      flexWrap: 'wrap',
      padding: 5,
      marginBottom: 5,
      borderRadius: 5,
      backgroundColor: Colors.grayBg,

      // ...Platform.select({
      //   ios: {
      //     shadowColor: '#000',
      //     shadowOffset: {
      //       width: 0,
      //       height: 1,
      //     },
      //     shadowOpacity: 0.18,
      //     shadowRadius: 1.0,
      //   },
      //   android: {
      //     elevation: 1,
      //   },
      // }),
    },
    itemInner: {
      flexDirection: 'row',
      width: width - 150,
      alignItems: 'center',
    },
    itemIcon: {
      marginRight: width < 400 ? 7 : 15,
      backgroundColor: '#E3F1ED',
      height: 46,
      width: 46,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 5,
    },
    itemId: {
      ...Typography.interRegular,
      // fontSize: width < 400 ? 13 : 13,
      fontSize: 13,
      color: Colors.black,
      // marginRight: 15,
      width: 45,
      fontWeight: '700',
      textAlign: 'center',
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
      width: width < 400 ? 30 : 40,
      marginRight: 15,
      alignItems: 'center',
    },
    itemShipping: {
      fontSize: 11,
    },
    itemListData: {
      flexDirection: 'column',
      marginRight: 10,
      // width: width < 400 ? width - 55 - 140 : width - 80 - 140,
      flex: 1,
      paddingLeft: 5,
    },
    itemListName: {
      ...Typography.interRegular,
      fontSize: width < 400 ? 11 : 13,
      color: Colors.black,
    },
    deliverItemListData: {
      flexDirection: 'column',
      marginRight: 10,
      // width: width < 400 ? width - 60 - 170 : width - 60 - 205,
      width: '100%',
    },
    itemName: {
      ...Typography.interRegular,
      fontSize: width < 400 ? 12 : 13,
      color: Colors.black,
      fontWeight: '700',
    },
    itemCustomerAddress: {
      ...Typography.interRegular,
      fontSize: width < 400 ? 10 : 11,
      color: Colors.black,
      fontWeight: '700',
    },
    itemListCustomerAddress: {
      ...Typography.interRegular,
      fontSize: width < 400 ? 10 : 11,
      color: Colors.black,
    },
    itemPositionsWrapper: {
      width: 30,
      height: 30,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 50,
      backgroundColor: Colors.lightBlue,
    },
    itemAbsoluteWrapper: {
      position: 'absolute',
      top: 5,
      right: 5,
      zIndex: 2,
      width: 20,
      height: 20,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 50,
      backgroundColor: Colors.yellow,
    },
    itemPositions: {
      ...Typography.interRegular,
      fontSize: 14,
      color: Colors.white,
    },
    wrapperIcons: {
      flexDirection: 'row',
      alignItems: 'center'
    },
    calendarWrapper: {
      marginBottom: 10,
    },
    listWrapper: {
      flex: 9,
      flexDirection: 'column',
      justifyContent: 'space-between',
    },
    pickUpList: {
      flexDirection: 'column',
      justifyContent: 'flex-start',
      width,
      marginBottom: 15,
      flex: 4,
    },
    deliverList: {
      flexDirection: 'column',
      justifyContent: 'flex-start',
      width,
      marginBottom: 15,
      flex: 8,
    },

    list: {
      flex: 1,
    },

    contentContainer: {
      width: width,

      ...Platform.select({
        ios: {
          paddingHorizontal: 30,
        },

        android: {
          paddingHorizontal: 0,
        },
      }),
    },

    itemMoveIconWrapper: {
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      marginTop: 5,
      width: width < 400 ? 45 : 30,
      marginRight: width < 400 ? 7 : 15,
    },
    itemMoveIcon: {
      color: '#fff',
    },
    controlButton: {
      backgroundColor: Colors.primaryAccent,
      height: 25,
      width: 25,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 5,
      marginBottom: 5,
    },
    disabled: {
      backgroundColor: Colors.lightBlueAccent,
      height: 25,
      width: 25,
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: 5,
      marginBottom: 5,
    },
    selectWrapper: {
      justifyContent: 'center',
      width,
      alignItems: Platform.OS === 'ios' ? 'flex-start' : 'center'
    },
    centerView: {
      justifyContent: 'center',
      alignItems: 'center',
      width: width,
    },
    checkboxWrapper: {
      marginRight: 0,
      height: 45,
      alignItems: 'center',
      justifyContent: 'center'
    },
    checkbox: {
      marginRight: 6,
    },
    swipeItem: {
      width: 330,
      flex: 1,
      borderRadius: 5,
    },
  });

  const selectStyles = StyleSheet.create({
    wrapper: {
      marginTop: 10,
      marginBottom: 10,
      flexWrap: 'wrap',
    },
    inputIOS: {
      borderWidth: 1,
      height: 50,
      lineHeight: 16,
      paddingLeft: 10,
      paddingTop: 3,
      width: width - 50,
      ...Typography.interRegular,
      color: Colors.black,
      fontSize: 11,
    },
    inputAndroid: {
      borderWidth: 1,
      height: 50,
      lineHeight: 16,
      paddingLeft: 10,
      paddingTop: 3,
      width: Platform.OS === 'ios' && width > height ? width - 140 : width - 40,
      ...Typography.interRegular,
      color: Colors.black,
      fontSize: 11,
    },
    viewContainer: {
      height: 50,
      paddingHorizontal: 20,
      paddingRight: 0,
      borderWidth: 0,
      borderColor: Colors.lightGray,
      borderRadius: 5,
      marginBottom: 15,
      alignItems: "center",
      justifyContent: "center"
    },
    placeholder: {
      color: Colors.black,
      flexWrap: 'wrap',
    },
  });
  return { commonStyles, selectStyles };
};
