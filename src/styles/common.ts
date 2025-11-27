import {StyleSheet, Dimensions, Platform, useWindowDimensions} from 'react-native';
import { Colors, Typography } from './index';
import {disabledText, lightGray, lightGrayAccent, primary} from "./colors";


export const useCommonStyle = () => {
  const { height, width } = useWindowDimensions();
  const common = StyleSheet.create({
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginHorizontal: 20,
      width: Platform.OS === 'ios' && width > height ? width - 140 : width - 40,

      paddingBottom: 10,
      borderBottomWidth: 1,
      borderBottomColor: Colors.weakGray,
    },
    infoRow: {
      flexDirection: 'column',
      paddingBottom: 10,
      paddingTop: 10,
    },
    infoRowList: {
      flexDirection: 'column',
      paddingBottom: 10,
      paddingTop: 10,
      width,
    },
    withBorder: {
      borderBottomColor: Colors.weakGray,
      borderBottomWidth: 1,
    },
    headerBtn: {
      paddingVertical: 4,
    },
    headerId: {
      fontSize: 18,
      paddingTop: 3,
    },
    itemPositionsWrapper: {
      width: 30,
      height: 30,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 50,
      backgroundColor: Colors.lightBlue,
    },
    itemPositionsNewWrapper: {
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 6,
      paddingHorizontal: 16,
      paddingVertical: 6,
      minWidth: 40,
      minHeight: 40,
      borderWidth: 0.7,
      borderColor: '#D2DEEF',
    },
    itemPositions: {
      ...Typography.interRegular,
      fontSize: 14,
      color: Colors.white,
    },
    itemNewPositions: {
      ...Typography.interRegular,
      fontSize: 12,
      color: Colors.primary,
    },
    itemAbsoluteWrapper: {
      position: 'absolute',
      top: 35,
      right: 25,
      zIndex: 2,
      width: 20,
      height: 20,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 50,
      backgroundColor: Colors.yellow,
    },
    date: {
      ...Typography.interRegular,
      color: Colors.black,
      fontSize: 16,
      fontWeight: '700',
      flex: 1,

      textAlign: 'right',
    },
    objectTitle: {
      ...Typography.interRegular,
      color: Colors.black,
      fontSize: 14,
      flex: 1,
    },
    descWrapper: {
      borderWidth: 1,
      borderColor: Colors.weakGray,
      padding: 10,
      borderRadius: 4,
      marginTop: 15,
    },
    noteWrapper: {
      backgroundColor: Colors.lightGrayAccent,
      padding: 10,
      borderRadius: 4,
    },
    tabs: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      marginBottom: 7,
      marginTop: 10,
      marginHorizontal: 20,
      width: width > height ? '93%' : width - 40,
    },
    tab: {
      marginRight: 5,
      paddingVertical: 5,
      paddingHorizontal: 4,
      flex: 1,
      alignItems: 'center'
    },
    tabActive: {
      backgroundColor: Colors.lightBlueAccent,
      borderRadius: 2,
      color: Colors.black,
    },
    tabText: {
      ...Typography.interRegular,
      color: Colors.darkGray,
      fontSize: 14,
    },
    activeTabText: {
      color: Colors.black,
    },
    itemRow: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
      alignItems: 'center',
      marginHorizontal: 20,
      // width: width - 40,
      width: width > height ? '93%' : width - 40,
      flexWrap: 'wrap',
      padding: 10,
      borderWidth: 1,
      borderColor: Colors.whiteAccent,
      marginBottom: 5,
      borderRadius: 4,
    },
    itemNewRow: {
      flexDirection: 'row',
      justifyContent: 'flex-start',
      alignItems: 'center',
      marginHorizontal: 20,
      width: width > height ? '93%' : width - 40,
      flexWrap: 'wrap',
      padding: 16,
      backgroundColor: '#fff',
      marginBottom: 5,
      borderRadius: 6,
    },
    itemIcon: {
      marginRight: 15,
      width: 25,
      alignItems: 'center',
      justifyContent: 'center',
    },
    itemImage: {
      height: 35,
      width: 35,
      resizeMode: 'contain',
    },
    itemListData: {
      flexDirection: 'column',
      width: width < 400 ? width - 40 - 165 : width - 40 - 180,
      flex: 1,
      paddingLeft: 4,
      paddingRight: 7,
    },
    itemName: {
      ...Typography.interRegular,
      fontSize: width < 400 ? 12 : 13,
      color: Colors.black,
      fontWeight: '700',
      paddingLeft: 5,
    },
    itemNewName: {
      fontSize: 12,
      lineHeight: 16,
      color: Colors.primary,
      fontWeight: '400',
    },
    itemNewNameGray: {
      fontSize: 12,
      lineHeight: 16,
      color: '#87A0A2',
      fontWeight: '400',
    },
    itemId: {
      ...Typography.interRegular,
      fontSize: width < 400 ? 11 : 13,
      color: Colors.black,
      marginRight: 15,
      width: 60,
    },
    itemIdWrapper: {
      flexDirection: 'column',
      width: width < 400 ? 45 : 60,
      marginRight: 10,
      justifyContent: 'center',
    },
    itemDate: {
      ...Typography.interRegular,
      fontSize: width < 400 ? 11 : 12,
      color: Colors.black,
      marginRight: 15,
      width: 70,
      fontWeight: '700',
    },
    itemNewIdWrapper: {
      flexDirection: 'column',
      marginRight: 10,
      justifyContent: 'center',
    },
    itemNewId: {
      ...Typography.interRegular,
      fontSize: 16,
      width: '100%',
      color: Colors.primary,
      marginRight: 15,
    },
    itemNewDate: {
      ...Typography.interRegular,
      fontSize: 12,
      width: '100%',
      color: Colors.disabledText,
      marginRight: 15,
      fontWeight: '400',
    },
    galleryBtn: {
      marginLeft: 15,
    },
    galleryBlock: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'center'
    }
  });

  return { common };
}
