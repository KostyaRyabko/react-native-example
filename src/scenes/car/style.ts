import { StyleSheet, useWindowDimensions, Platform } from 'react-native';
import Constants from 'expo-constants';
import { Colors, Typography } from '../../styles';
import {white} from "../../styles/colors";

const { statusBarHeight } = Constants;

export const useStyle = () => {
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
        headerTitle: {
            ...Typography.interMedium,
            color: Colors.black,
            fontSize: 20,
            lineHeight: 29,
        },
        mh20: {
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
            width: width < 400 ? 30 : 40,
            marginRight: 15,
        },
        itemListData: {
            flexDirection: 'column',
            marginRight: 10,
            width: width < 400 ? width - 195 : width / 3,
            paddingLeft: 5,
        },
        itemListCar: {
            flexDirection: 'column',
            marginRight: 10,
            width: width - 180,
            paddingLeft: 5,
        },
        itemListName: {
            ...Typography.interRegular,
            fontSize: width < 400 ? 11 : 13,
            color: Colors.black,
        },
        itemListNameRed: {
            ...Typography.interRegular,
            fontSize: width < 400 ? 11 : 13,
            color: Colors.red,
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
    });
    return { styles };
};
