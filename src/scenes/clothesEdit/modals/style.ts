import {StyleSheet, Dimensions, useWindowDimensions, Platform} from 'react-native';
import Constants from 'expo-constants';
import {Colors, Typography} from '../../../styles';
import {baseSecondary, mainBlue} from "../../../styles/colors";

const {statusBarHeight} = Constants;

export const modalStyle = () => {
    const {height, width} = useWindowDimensions();
    const modalStyles = StyleSheet.create({
        modalWrapper: {
            flex: 1,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'rgba(0, 0, 0, .64)',
        },
        modalContent: {
            backgroundColor: Colors.white,
            width: width - 50,
            borderRadius: 15,
            padding: 20,
        },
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

            marginTop: 2,
            marginHorizontal: 20,
        },
        headerBtn: {
            borderWidth: 1,
            // borderColor: Colors.lightGray,
            paddingHorizontal: 10,
            paddingVertical: 4,
            borderRadius: 8,
        },
        headerRow: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
        },
        headerTitle: {
            ...Typography.interMedium,
            color: Colors.primary,
            fontSize: 18,
            fontWeight: '700',
            lineHeight: 24,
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
            fontSize: 14,
        },
        objectTitle: {
            ...Typography.interRegular,
            color: Colors.black,
            fontSize: 14,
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
            textDecorationLine: 'underline',
        },
        orderPosition: {
            // marginBottom: 15,
        },
        subTitle: {
            ...Typography.interMedium,
            color: Colors.black,
            fontSize: 16,
            marginBottom: 10,
        },
        orderItem: {
            ...Typography.interRegular,
            color: Colors.black,
            fontSize: 14,
            marginVertical: 5,
        },
        orderItemWrapper: {
            borderRadius: 5,
            marginTop: 10,
            paddingLeft: 5,
            width: width * 0.9,
        },
        buttonsWrapper: {
            flexDirection: 'row',
            justifyContent: 'space-between',
            marginTop: 30,
        },
        button: {
            marginTop: 20,
        },
        swipeItem: {
            width: 330,
            flex: 1,
            borderRadius: 5,
        },
        paginationBoxStyle: {
            position: "absolute",
            bottom: -50,
            padding: 0,
            alignItems: "center",
            alignSelf: "center",
            justifyContent: "center",
            paddingVertical: 10
        },
        dotStyle: {
            width: 20,
            height: 3,
            borderRadius: 5,
            marginHorizontal: 0,
            padding: 0,
            margin: 0,
            backgroundColor: "rgba(128, 128, 128, 0.92)"
        },
        receiversTable: {
            borderRadius: 6,
            borderWidth: 1,
            borderColor: Colors.baseSecondary,
            marginTop: 12
        },
        receiversItem: {
            borderRadius: 6,
            borderBottomWidth: 1,
            borderColor: Colors.baseSecondary,
            paddingVertical: 12,
            paddingHorizontal: 16,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center'
        },
        btnAction: {
            borderWidth: 1,
            borderColor: '#D2DEEF',
            borderRadius: 4,
            width: 30,
            height: 30,
            justifyContent: 'center',
            alignItems: 'center',
            paddingVertical: 4,
            marginHorizontal: 4,
            padding: 6
        },
        receiversCount: {
            borderRadius: 4,
            backgroundColor: Colors.mainBlue,
            paddingHorizontal: 12,
            paddingVertical: 4,
        },
        subTitleModal: {
            fontSize: 14,
            fontWeight: '600',
            lineHeight: 16,
            color: Colors.primary,
            marginBottom: 8,
            zIndex: 1
        }
    });

    return {modalStyles};
};
