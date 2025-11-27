import {StyleSheet, Dimensions, Platform, useWindowDimensions} from 'react-native';
import { Colors, Typography } from '../../styles';
import {white} from "../../styles/colors";

export const useStyle = () => {
    const { height, width } = useWindowDimensions();
    const styles = StyleSheet.create({
        container: {
            flex: 1,
            alignItems: 'flex-start',
            flexDirection: 'column',
            backgroundColor: Colors.white,
        },
        contentWrapper: {
            flex: 5,
            flexDirection: 'column',
            justifyContent: 'flex-start',
            alignItems: 'center',
            width: width > height ? '73%' : '100%',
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
        },
        headerTitle: {
            ...Typography.interMedium,
            color: Colors.black,
            fontSize: 20,
            lineHeight: 29,
        },
        mh20: {
            width: width,
            alignItems: 'flex-start',
            marginHorizontal: 20,
        },
        selectCar: {
            marginHorizontal: 0,
            backgroundColor: "white",
            marginBottom: 0,
            marginTop: 5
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
            fontSize: 13,
            color: Colors.black,
            width: 45,
            fontWeight: '700',
            textAlign: 'center',
        },
        itemIdWrapper: {
            flexDirection: 'column',
            marginRight: 15,
            minHeight: 30,
            justifyContent: "center",
        },
        itemUserWrapper: {
            flexDirection: 'column',
            marginLeft: 5,
            justifyContent: 'center',
            alignItems: 'flex-start',
            width: Platform.OS === 'ios' && width > height ? width - 140 : width - 40,
        },
        message: {
            ...Typography.interRegular,
            fontSize: 13,
            color: Colors.black,
            fontWeight: '700',
        },
        user: {
            ...Typography.interRegular,
            fontSize: 13,
            color: Colors.black,
            width: Platform.OS === 'ios' && width > height ? width - 140 : width - 40,
            fontWeight: '700',
        },
        itemListData: {
            flexDirection: 'column',
            marginRight: 10,
            width: width < 400 ? width - 195 : width / 3,
            paddingLeft: 5,
        },
        itemListName: {
            ...Typography.interRegular,
            fontSize: width < 400 ? 11 : 13,
            color: Colors.black,
        },
        controlButton: {
            backgroundColor: Colors.primaryAccent,
            height: 30,
            width: 100,
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 5,
            marginBottom: 5,
        },
        listIcon: {
            alignItems: 'center',
            justifyContent: 'center',
        },
        calendarWrapper: {
            marginBottom: 10,
            width: width,
        },
        pickUpList: {
            flexDirection: 'column',
            justifyContent: 'flex-start',
            width,
            marginBottom: 15,
            flex: 1,
        },
    });

    return { styles };
}
