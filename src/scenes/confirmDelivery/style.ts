import {StyleSheet, Dimensions, useWindowDimensions, Platform} from 'react-native';
import Constants from 'expo-constants';
import { Colors, Typography } from '../../styles';

const { statusBarHeight } = Constants;

export const deliveryStyle = () => {
  const { height, width } = useWindowDimensions();
  const styles = StyleSheet.create({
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
    headerNav: {
      width: Platform.OS === 'ios' && width > height ? width - 140 : width - 40,
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 20,
      marginTop: 2,
      marginHorizontal: 20,
    },
    headerBtn: {
      borderWidth: 1,
      borderColor: Colors.lightGray,
      paddingHorizontal: 10,
      paddingVertical: 4,
      borderRadius: 8,
    },
    headerRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 20,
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
      height: 30,
      width: 30,
    },
    date: {
      ...Typography.interRegular,
      color: Colors.black,
      fontSize: 14,
    },
    objectTitle: {
      ...Typography.interRegular,
      color: Colors.black,
      fontSize: 14,
    },
    imageWrapper: {
      padding: 15,
      borderWidth: 1,
      borderColor: Colors.lightGray,
      borderRadius: 8,
      marginBottom: 20,
      flexDirection: 'row',
      justifyContent: 'center',
      alignItems: 'center',
      flexWrap: 'wrap',
    },
    image: {
      height: 150,
      width: 150,
      resizeMode: 'contain',
      marginBottom: 15,
    },
    signWrapper: {
      padding: 15,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 20,
    },
    signImage: {
      height: 150,
      width: Platform.OS === 'ios' && width > height ? width - 140 / 2 : width - 40 / 2,
      resizeMode: 'contain',
    },
    signBtn: {
      width: (width - 120) / 2,
      flexDirection: 'row',
      borderWidth: 1,
      borderColor: Colors.lightGray,
      paddingHorizontal: 10,
      paddingVertical: 3,
      borderRadius: 8,
      justifyContent: 'center',
      alignItems: 'center',
    },
    signBtnIcon: {
      marginRight: 10,
    },
    signBtnText: {
      ...Typography.interRegular,
      color: Colors.black,
      fontSize: 14,
    },
    noSignature: {
      ...Typography.interRegular,
      color: Colors.black,
      fontSize: 14,
    },
    button: {
      marginTop: 20,
      marginBottom: 20,
    },
    textarea: {
      height: 150,
    },
    listIcon: {
      alignItems: 'center',
      justifyContent: 'center',
      height: 40,
      flexDirection: 'row',
    },
    rowPhoto: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 10,
    },
    gridPhoto: {
      flexDirection: 'row',
      flexWrap: 'wrap'
    },
    previewPhoto: {
      height: height * 0.13,
      width: width * 0.35,
      resizeMode: 'cover',
      borderRadius: 10,
      marginBottom: 10,
      marginRight: 15
    },
    deletePhoto: {
      position: 'absolute',
      top: -10,
      right: -10,
      backgroundColor: Colors.grayBg,
      borderRadius: 25,
    },
    modalShowPhoto: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'black'
    },
    fullShowPhoto: {
      resizeMode: 'contain',
      height: height,
      width: width,
      borderRadius: 10,
      marginBottom: 10
    }
  });
  const selectStyles = StyleSheet.create({
    wrapper: {
      marginBottom: 0,
      flexWrap: 'wrap',
    },
    inputIOS: {
      borderWidth: 0,
      height: 50,
      lineHeight: 16,
      paddingLeft: 0,
      paddingTop: 3,
      width: width - 100,
      ...Typography.interRegular,
      color: Colors.black,
      fontSize: 11,
    },
    inputAndroid: {
      borderWidth: 0,
      height: 50,
      lineHeight: 16,
      paddingLeft: 0,
      paddingTop: 3,
      width: width - 70,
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
  const textInputStyles = StyleSheet.create({
    input: {
      height: 100,
    },
    wrapper: {
    }
  });

  return { styles, selectStyles, textInputStyles };
}
