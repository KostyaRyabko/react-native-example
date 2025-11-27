import {Platform, StyleSheet, useWindowDimensions} from 'react-native';
import Constants from 'expo-constants';
import { Colors, Typography } from '../../styles';

const { statusBarHeight } = Constants;

export const useStyle = () => {
  const { height, width } = useWindowDimensions();
  const styleOrder = StyleSheet.create({
    container: {
      flex: 1,
      alignItems: 'flex-start',
      flexDirection: 'column',
      backgroundColor: Colors.white,
      paddingTop: statusBarHeight + 10,
    },
    containerInner: {
      marginHorizontal: 20,
      width: Platform.OS === 'ios' && width > height ? width - 140 : width - 40,
      flexDirection: 'column',
      justifyContent: 'space-between',
      flex: 1,
    },
    headerBar: {
      flexDirection: 'column',
    },
    headerId: {
      fontSize: 18,
    },
    headerNav: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginHorizontal: 20,
      width: Platform.OS === 'ios' && width > height ? width - 140 : width - 40,
      paddingBottom: 10,
      borderBottomWidth: 1,
      borderBottomColor: Colors.weakGray,
    },
    headerBtn: {
      paddingVertical: 4,
    },
    headerRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      // marginBottom: 20,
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
    headerTitle: {
      ...Typography.interMedium,
      color: Colors.black,
      fontSize: 20,
      lineHeight: 29,
    },
    headerStep: {
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: Colors.darkGray,
      borderRadius: 25,
      height: 30,
      width: 30,
    },
    headerStepText: {
      ...Typography.interRegular,
      color: Colors.black,
      fontSize: 14,
      lineHeight: 16,
      textAlign: 'center',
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
      color: Colors.blue,
      fontSize: 14,
      flex: 2,
    },
    descWrapper: {
      borderWidth: 1,
      borderColor: Colors.darkGray,
      padding: 10,
      borderRadius: 8,
      marginBottom: 15,
    },
    desc: {
      ...Typography.interRegular,
      color: Colors.black,
      fontSize: 14,
    },
    contactData: {
      flexDirection: 'row',
      justifyContent: 'space-between',
    },
    contactPerson: {
      ...Typography.interRegular,
      color: Colors.black,
      fontSize: 14,
    },
    contactPhone: {
      ...Typography.interRegular,
      color: Colors.blue,
      fontSize: 16,
    },
    orderPosition: {
      // marginBottom: 15,
    },
    subTitle: {
      ...Typography.interMedium,
      color: Colors.black,
      fontSize: 16,
      marginBottom: 5,
    },
    orderItem: {
      ...Typography.interRegular,
      color: Colors.black,
      fontSize: 14,
      marginVertical: 3.5,
    },
    orderItemWrapper: {
      borderRadius: 5,
      marginTop: 10,
      paddingLeft: 5,
      width: width * 0.9,
    },
    toolName: {
      ...Typography.interRegular,
      color: Colors.black,
      fontSize: 14,
      marginBottom: 7,
      width: width * 0.38,
    },
    toolNote: {
      ...Typography.interRegular,
      color: Colors.black,
      fontSize: 14,
      marginBottom: 7,
      paddingLeft: 10,
      paddingRight: 10,
      width: width * 0.35
    },
    button: {
      width: width * 0.9,
      marginTop: 40,
      marginBottom: 20,
      backgroundColor: Colors.primaryAccent,
      fontSize: 20,
    },
    swipeItem: {
      width: 330,
      flex: 1,
      paddingRight: 50,
      borderRadius: 5,
      marginTop: 10
    },
  });
  return  { styleOrder };
}
