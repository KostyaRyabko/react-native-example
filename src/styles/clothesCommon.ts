import {StyleSheet, Dimensions, Platform, useWindowDimensions} from 'react-native';
import {Colors, Typography} from './index';
import {baseSecondary, lightGray, lightGrayAccent, primary} from "./colors";


export const useClothesCommonStyle = () => {
    const {height, width} = useWindowDimensions();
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
        itemPositions: {
            ...Typography.interRegular,
            fontSize: 14,
            color: Colors.white,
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
        tabsTransfers: {
            flexDirection: 'row',
            // justifyContent: 'space-around',
            flexWrap: 'wrap',
            marginBottom: 7,
            marginTop: 10,
            marginHorizontal: 20,
            width: width > height ? '93%' : width - 40,
            maxHeight: 80
        },
        tab: {
            paddingVertical: 8,
            paddingHorizontal: 16,
            borderWidth: 0.7,
            borderColor: '#D2DEEF',
            flex: 1,
            alignItems: 'center',
        },
        tabActive: {
            backgroundColor: Colors.baseSecondary,
            borderWidth: 0.7,
            borderColor: '#D2DEEF',
            color: Colors.black,
        },
        tabTransfers: {
            padding: 8,
            borderRadius: 8,
            minWidth: 100,
            height: '100%',
            alignItems: 'center',
            justifyContent: 'center',
            maxWidth: 100,
        },
        tabText: {
            color: Colors.primary,
            fontSize: 14,
            textAlign: 'center'
            // flexWrap: 'wrap'
        },
        activeTabText: {
            color: Colors.primary,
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
        galleryBtn: {
            marginLeft: 15,
        },
        galleryBlock: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center'
        }
    });
    const textInputStyles = StyleSheet.create({
        input: {
            paddingVertical: 12,
            paddingHorizontal: 16,
            borderColor: Colors.baseSecondary,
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
        headerBar: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginHorizontal: 20,
            width: Platform.OS === 'ios' && width > height ? width - 140 : width - 40,
            marginBottom: 20,
            backgroundColor: 'white'
        },
        headerInfo: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginHorizontal: 20,
            marginBottom: 15,
            backgroundColor: 'white'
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
        headerNav: {
            width: '100%',
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: 2,
            paddingHorizontal: 20,
            paddingVertical: 16,
            borderBottomWidth: 0.7,
            borderColor: '#D2DEEF',
        },
        headerBtn: {},
        headerInfoBar: {
            paddingTop: 12,
            backgroundColor: 'white'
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
        noteBoldText: {
            fontSize: 14,
            fontWeight: '700',
            lineHeight: 24,
            color: Colors.primary,
        },
        iconAction: {
            width: 20,
            height: 20,
            resizeMode: 'contain',
            marginRight: 10,
        },
        item: {
            padding: 16,
            backgroundColor: Colors.white,
            borderRadius: 8,
            marginBottom: 8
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
        },
        checkboxWrapper: {
            marginRight: 0,
            height: 45,
            alignItems: 'center',
        },
        checkbox: {
            marginRight: 6,
        },
        rowSpaceBetween: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center'
        },
        iconLittleSize: {
            width: 18,
            height: 18,
            resizeMode: 'contain',
            marginRight: 10
        },
        iconHugeSize: {
            width: 24,
            height: 24,
            resizeMode: 'contain',
        },
        list: {
            backgroundColor: '#F3F6FB',
        },
        listContent: {
            flex: 1,
            justifyContent: 'space-between',
            // marginTop: 12
        },
        content: {
            marginHorizontal: 20,
        },
        footer: {
            paddingHorizontal: 20,
            paddingVertical: 18,
            backgroundColor: 'white'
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
        buttonSecondary: {
            backgroundColor: '#E4EBF6',
            textAlign: 'center',
            paddingVertical: 10,
            paddingHorizontal: 24,
            borderRadius: 8,
        },
        successText: {
            fontSize: 14,
            fontWeight: '400',
            lineHeight: 24,
            color: Colors.success,
        },
        warningText: {
            fontSize: 14,
            fontWeight: '400',
            lineHeight: 24,
            color: Colors.warning,
        },
        buttonPreview: {
            justifyContent: 'center',
            paddingVertical: 6,
            borderRadius: 4,
            flexDirection: 'row',
            alignItems: 'center'
        },
        transferItem: {
            paddingVertical: 8,
            borderTopWidth: 0.5,
            borderBottomWidth: 0.5,
            borderColor: '#D2DEEF',
            marginHorizontal: -16,
            paddingHorizontal: 16
        }
    });

    return {common, styles, textInputStyles};
}
