import {StyleSheet, useWindowDimensions, Platform} from 'react-native';
import Constants from 'expo-constants';
import { Colors, Typography } from '../../styles';

const { statusBarHeight } = Constants;

export const galleryStyle = () => {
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
            paddingHorizontal: 20,
            marginTop: 10,
            width: width,
            height: height * 0.75,
            flexDirection: 'column',
            justifyContent: 'space-between',
            flex: 1,
        },
        headerBar: {
            flexDirection: 'column',
            marginBottom: 15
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
        button: {
            marginTop: 20,
            marginBottom: 20,
        },
        rowPhoto: {
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 10,
        },
        gridPhoto: {
            flexDirection: 'row',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            width: '100%'
        },
        addPhoto: {
            height: width * 0.41,
            width: width * 0.41,
            resizeMode: 'cover',
            marginBottom: 10,
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: 10,
            borderStyle: 'dashed',
            borderWidth: 1,
            borderColor: '#D9D9D9',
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
        previewPhoto: {
            height: width * 0.41,
            width: width * 0.41,
            resizeMode: 'cover',
            borderRadius: 10,
            marginBottom: 15,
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
        },
        commentBlock: {
            borderRadius: 10,
            borderWidth: 1,
            borderColor: 'rgba(0, 0, 0, 0.15)',
            padding: 15,
        },
        titleComment: {
            fontSize: 17,
            fontWeight: 500,
            marginBottom: 12,
            color: '#333'
        },
        comment: {
            fontSize: 17,
            fontWeight: 400,
            color: '#333'
        }
    });

    return { styles };
}
