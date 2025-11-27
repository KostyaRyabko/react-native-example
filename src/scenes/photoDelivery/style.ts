import {StyleSheet, Dimensions, useWindowDimensions, Platform} from 'react-native';
import Constants from 'expo-constants';
import {Colors, Typography} from '../../styles';

const {statusBarHeight} = Constants;

export const useStyle = () => {
    const {height, width} = useWindowDimensions();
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
        camera: {
            flex: 1,
            width,
        },
        previewPhoto: {
            backgroundColor: 'transparent',
            flex: 1,
            width: '100%',
            height: '100%'
        },
        previewPhotoBtn: {
            flex: 1,
            flexDirection: 'column',
            padding: 15,
            justifyContent: 'flex-end',
            alignItems: 'center'
        },
        previewPhotoReTake: {
            width: 130,
            height: 40,
            alignItems: 'center',
            borderRadius: 4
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
        item: {
            marginBottom: 10,
            flexDirection: 'row',
            width,
            paddingLeft: 20,
        },
        checkbox: {
            marginBottom: 0,
            marginRight: 10,
        },
        label: {
            ...Typography.interRegular,
            color: Colors.text,
            fontSize: 14,
        },
        cameraBtn: {
            width: 70,
            height: 70,
            bottom: 0,
            borderRadius: 50,
            backgroundColor: '#fff'
        },
        absoluteCameraBtn: {
            position: 'absolute',
            bottom: 0,
            flexDirection: 'row',
            flex: 1,
            width: '100%',
            padding: 20,
            justifyContent: 'space-between'
        },
        containerBtn: {
            alignSelf: 'center',
            flex: 1,
            alignItems: 'center',
            flexDirection: 'row',
            justifyContent: 'space-between',
            paddingHorizontal: 15,
        },
        galleryPick: {
          borderRadius: 100,
          padding: 10,
          backgroundColor: 'rgba(255, 255, 255, 0.10)',
        },
        flashIcon: {
            width: 40,
            height: 40,
            resizeMode: 'contain'
        }
    });

    return {styles};
}
