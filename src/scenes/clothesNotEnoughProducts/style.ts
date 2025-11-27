import {StyleSheet, Dimensions, useWindowDimensions, Platform} from 'react-native';
import Constants from 'expo-constants';
import {Colors, Typography} from '../../styles';
import {disabledBlock, disabledBtnText, disabledText, mainBlue, mainGreen} from "../../styles/colors";

const {statusBarHeight} = Constants;

export const orderStyle = () => {
    const {width, height} = useWindowDimensions();
    const selectStyles = StyleSheet.create({
        wrapper: {
            marginBottom: 0,
            flexWrap: 'wrap',
        },
        inputIOS: {
            borderWidth: 0,
            height: 30,
            lineHeight: 16,
            paddingLeft: 0,
            paddingTop: 3,
            width: 82,
            ...Typography.interRegular,
            color: Colors.black,
            fontSize: 11,
        },
        inputAndroid: {
            borderWidth: 0,
            height: 30,
            lineHeight: 16,
            paddingLeft: 0,
            paddingTop: 3,
            marginTop: 6,
            width: 82,
            ...Typography.interRegular,
            color: Colors.black,
            fontSize: 11,
        },
        viewContainer: {
            height: 30,
        },
        placeholder: {
            color: Colors.red,
            flexWrap: 'wrap',
        },
    });

    const selectToolStyles = StyleSheet.create({
        wrapper: {
            marginBottom: 0,
            flexWrap: 'wrap',
        },
        inputIOS: {
            borderWidth: 0,
            height: 30,
            lineHeight: 16,
            paddingLeft: 0,
            paddingTop: 3,
            width: width - 120,
            ...Typography.interRegular,
            color: Colors.black,
            fontSize: 11,
        },
        inputAndroid: {
            borderWidth: 0,
            height: 30,
            lineHeight: 16,
            paddingLeft: 0,
            paddingTop: 3,
            width: width - 120,
            ...Typography.interRegular,
            color: Colors.black,
            fontSize: 11,
        },
        viewContainer: {
            height: 30,
        },
        placeholder: {
            color: Colors.red,
            flexWrap: 'wrap',
        },
    });

    const selectDeliverReceivedStyles = StyleSheet.create({
        wrapper: {
            marginBottom: 0,
            flexWrap: 'wrap',
        },
        inputIOS: {
            borderWidth: 0,
            height: 30,
            paddingLeft: 0,
            paddingTop: 3,
            width: Platform.OS === 'ios' && width > height ? width - 140 : width - 40,
            ...Typography.interRegular,
            color: Colors.black,
            fontSize: 14,
        },
        inputAndroid: {
            borderWidth: 0,
            height: 30,
            paddingLeft: 0,
            paddingTop: 3,
            width: Platform.OS === 'ios' && width > height ? width - 140 : width - 40,
            ...Typography.interRegular,
            color: Colors.black,
            fontSize: 14,
        },
        viewContainer: {
            height: 30,
        },
        placeholder: {
            color: Colors.red,
            flexWrap: 'wrap',
        },
    });

    const textInputStyles = StyleSheet.create({
        input: {
            paddingVertical: 12,
            paddingHorizontal: 16,
            borderColor: Colors.baseSecondary,
            backgroundColor: 'white',
            borderWidth: 1,
            borderRadius: 4,
            width: 82,
        },
        inputDisabled: {
            paddingVertical: 12,
            paddingHorizontal: 16,
            backgroundColor: Colors.mainBlue,
            borderRadius: 4,
            width: 82,
        },
        wrapper: {
            width: 40,
            marginBottom: 0,
        },
    });

    const styles = StyleSheet.create({
        container: {
            flex: 1,
            alignItems: 'flex-start',
            justifyContent: 'space-between',
            flexDirection: 'column',
            backgroundColor: Colors.white,
            paddingTop: statusBarHeight + 10,
        },
        headerNav: {
            width: '100%',
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginBottom: 20,
            marginTop: 2,
            paddingHorizontal: 20,
            paddingVertical: 16,
            borderBottomWidth: 0.7,
            borderColor: '#D2DEEF',
        },
        headerBtn: {
            // padding: 35
        },
        headerInfoBar: {
            backgroundColor: 'white'
        },
        headerBar: {
            backgroundColor: 'white',
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginHorizontal: 20,
            width: Platform.OS === 'ios' && width > height ? width - 140 : width - 40,
            marginBottom: 20,
        },
        headerInfo: {
            backgroundColor: 'white',
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginHorizontal: 20,
            marginBottom: 15,
        },
        headerSteps: {
            flexDirection: 'row',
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
        headerTitle: {
            ...Typography.interMedium,
            color: Colors.primary,
            fontSize: 20,
            fontWeight: '700',
            lineHeight: 24,
        },
        title: {
            ...Typography.interMedium,
            color: Colors.primary,
            fontSize: 16,
            fontWeight: '700',
            lineHeight: 24,
            paddingBottom: 12,
        },
        subTitle: {
            color: Colors.primary,
            fontSize: 14,
            fontWeight: '600',
            lineHeight: 16,
            paddingVertical: 12,
        },
        subTitleNote: {
            color: Colors.primary,
            fontSize: 14,
            fontWeight: '600',
            lineHeight: 16,
            paddingVertical: 12,
        },
        objectData: {
            width: width - 110,
        },
        list: {
            backgroundColor: '#F3F6FB',
        },
        content: {
            marginHorizontal: 20,
        },
        noteWrapper: {
            paddingVertical: 8,
            paddingHorizontal: 16,
            backgroundColor: Colors.mainBlue,
            borderRadius: 8,
        },
        noteText: {
            fontSize: 14,
            fontWeight: '400',
            lineHeight: 24,
            color: Colors.primary,
        },
        warningText: {
            fontSize: 14,
            fontWeight: '400',
            lineHeight: 24,
            color: Colors.warning,
        },
        successText: {
            fontSize: 14,
            fontWeight: '400',
            lineHeight: 24,
            color: Colors.success,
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
        objectTitle: {
            ...Typography.interRegular,
            color: Colors.black,
            fontSize: 14,
        },
        customerName: {
            ...Typography.interRegular,
            color: Colors.black,
            fontSize: 12,
        },
        subTitle: {
            ...Typography.interMedium,
            color: Colors.black,
            fontSize: 16,
            marginBottom: 10,
        },
        toolItem: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: 12,
            backgroundColor: Colors.grayBg,
            borderRadius: 8,
            marginBottom: 15,
        },
        toolItemSwipe: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: 12,
            backgroundColor: Colors.grayBg,
            borderRadius: 8,
            marginBottom: 15,
            width: width * 0.9,
        },
        swipeItem: {
            width: 330,
            flex: 1,
            marginLeft: 20,
            borderRadius: 5,
            marginBottom: 15
        },
        iconWrapper: {
            borderWidth: 1,
            borderColor: Colors.darkGray,
            borderRadius: 25,
            width: 30,
            height: 30,
            justifyContent: 'center',
            alignItems: 'center',
            marginRight: 10,
        },
        toolData: {
            flexDirection: 'row',
            alignItems: 'center',
        },
        toolInfo: {
            width: width - 180,
        },
        toolName: {
            width: width - 180,
            flexWrap: 'wrap',
            marginBottom: 1,
        },
        itemTitle: {
            ...Typography.interRegular,
            color: Colors.black,
            fontSize: 14,
            marginBottom: 15,
        },
        itemWidth: {
            paddingVertical: 20,
            width,
        },
        item: {
            padding: 16,
            backgroundColor: Colors.white,
            borderRadius: 8,
            marginBottom: 8
        },
        toolLink: {
            ...Typography.interRegular,
            color: Colors.red,
            fontSize: 12,
        },
        materialInfo: {
            flexDirection: 'column',
        },
        btnOrderRow: {
            width: (width / 2) - 80,
        },
        btnOrderRowWithoutRest: {
            width: (width / 2) - 30,
        },
        btnConfirm: {
            width: width - 140,
        },
        btnReopen: {
            width: Platform.OS === 'ios' && width > height ? width - 140 : width - 40,
        },
        checkboxWrapper: {
            marginRight: 0,
            height: 45,
            alignItems: 'center',
        },
        checkbox: {
            marginRight: 6,
        },
        footerAction: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: 30,
        },
        listIcon: {
            alignItems: 'center',
            justifyContent: 'center',
        },
        countInfo: {
            ...Typography.interRegular,
            color: Colors.black,
            fontSize: 12,
            marginRight: 10,
        },
        button: {
            backgroundColor: Colors.mainGreen,
            textAlign: 'center',
            paddingVertical: 10,
            paddingHorizontal: 24,
            borderRadius: 8,
        },
        buttonDisabled: {
            backgroundColor: Colors.disabledBlock,
            textAlign: 'center',
            paddingVertical: 10,
            paddingHorizontal: 24,
            borderRadius: 8,
        },
        buttonTitle: {
            textAlign: 'center',
            fontSize: 16,
            color: Colors.primary,
            fontWeight: '700',
            lineHeight: 24
        },
        buttonDisabledTitle: {
            textAlign: 'center',
            fontSize: 16,
            color: Colors.disabledText,
            fontWeight: '700',
            lineHeight: 24
        },
        buttonDelete: {
            backgroundColor: '#E4EBF6',
            textAlign: 'center',
            paddingVertical: 10,
            paddingHorizontal: 24,
            borderRadius: 8,
        },
        buttonUndo: {
            backgroundColor: '#F5F8FA',
            textAlign: 'center',
            paddingVertical: 10,
            paddingHorizontal: 24,
            borderRadius: 8,
        },
        buttonSecondary: {
            backgroundColor: '#E4EBF6',
            textAlign: 'center',
            paddingVertical: 10,
            paddingHorizontal: 24,
            borderRadius: 8,
        },
        buttonPreview: {
            // maxWidth: 150,
            justifyContent: 'center',
            // paddingHorizontal: 16,
            paddingVertical: 6,
            borderRadius: 4,
            // backgroundColor: Colors.mainBlue,
            flexDirection: 'row',
            alignItems: 'center'
        },
        buttonPreviewMini: {
            maxWidth: 150,
            justifyContent: 'center',
            paddingHorizontal: 16,
            paddingVertical: 6,
            borderRadius: 4,
            backgroundColor: Colors.mainBlue,
            flexDirection: 'row',
            alignItems: 'center'
        },
        buttonPreviewText: {
            color: Colors.primary,
            fontSize: 14,
            fontWeight: '400',
            lineHeight: 24,
            textDecorationLine: 'underline'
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
        itemNewPositions: {
            ...Typography.interRegular,
            fontSize: 12,
            color: Colors.primary,
        },
        menuItem: {
            flexDirection: 'row',
            alignItems: 'center',
            paddingVertical: 16,
            paddingHorizontal: 12,
            width: 350
        },
        menuItemText: {
            color: Colors.primary,
            fontSize: 14,
            fontWeight: '600',
            lineHeight: 16,
        },
        menuIcon: {
            width: 28,
            height: 28,
            resizeMode: 'contain',
            marginRight: 13
        },
    });

    return {styles, selectToolStyles, textInputStyles, selectStyles, selectDeliverReceivedStyles};
}
