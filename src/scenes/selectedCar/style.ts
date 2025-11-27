import {StyleSheet, Dimensions, useWindowDimensions, Platform} from 'react-native';
import Constants from 'expo-constants';
import { Colors, Typography } from '../../styles';
import {red} from "../../styles/colors";

const { statusBarHeight } = Constants;

export const useStyle = () => {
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
            color: Colors.black,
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
            marginBottom: 7,
        },
        button: {
            marginTop: 40,
            marginBottom: 20,
            backgroundColor: Colors.primaryAccent,
            fontSize: 20,
        },
        buttonRed: {
            marginTop: 40,
            marginBottom: 20,
            backgroundColor: Colors.red,
            fontSize: 20,
        },
        listIcon: {
            alignItems: 'center',
            justifyContent: 'center',
        },
    });

    return { styles };
}
