import React, {useState, useEffect, useRef} from 'react';
import {connect} from 'react-redux';
import propTypes from 'prop-types';
import {StyleSheet, Text, View, TouchableOpacity, ImageBackground} from 'react-native';
import {BarCodeScanner} from 'expo-barcode-scanner';
import {FlatList} from 'react-native-gesture-handler';
import {Camera} from 'expo-camera';

import LocalizationContext from '../../context/LocalizationContext';

import Button from '../../components/Button';

import {getCart} from '../../selectors';
import {setAppError, setScannedData} from '../../actions/common';
import {
    searchQrCode,
    setScanCode,
    clearQrCart,
    updateItemAmount,
    searchQrInventCode,
} from '../../actions/search';
import KeyboardAvoidingComponent from '../../components/KeyboardAvoidingComponent';
import {Id} from '../../types';
import {useStyle} from './style';
import {FontAwesome} from "@expo/vector-icons";
import {Colors} from "../../styles";
import RadioButton from "../../components/RadioButton";

const mapStateToProps = (state: any) => {
    return {
        qrScanResponse: state.search.qrScanResponse,
        curStockScreen: state.search.curStockScreen,
        cartItems: getCart(state),
    };
};

const mapDispatchToProps = (dispatch: any) => {
    return {
        _setScannedData: (value: any) => dispatch(setScannedData(value)),
        _searchQrCode: (value: any) => dispatch(searchQrCode(value)),
        _searchQrInventCode: (value: any) => dispatch(searchQrInventCode(value)),
        _setScanCode: (value: any) => dispatch(setScanCode(value)),
        _clearQrCart: () => dispatch(clearQrCart()),
        _updateItemAmount: (id: Id, value: string) =>
            dispatch(updateItemAmount(id, value)),
        _setAppError: (value: any) => dispatch(setAppError(value)),
    };
};

let camera: Camera

const ReturnTool = ({
                        navigation,
                        route,
                        _setAppError,
                    }) => {
    const {styles} = useStyle();
    const {t} = React.useContext(LocalizationContext);
    const isMountedRef = useRef(false);
    const [hasPermission, setHasPermission] = useState(null);
    const [previewVisible, setPreviewVisible] = React.useState(false);
    const [capturedImage, setCapturedImage] = React.useState<any>(null);

    useEffect(() => {
        (async () => {
            const {status} = await BarCodeScanner.requestPermissionsAsync();
            setHasPermission(status === 'granted');
        })();
    }, []);

    useEffect(() => {
        isMountedRef.current = true;
        if (isMountedRef.current) {
            if (route.params && route.params) {
            }
        }
        return () => {
            isMountedRef.current = false;
        };
    }, [route]);

    const takePicture = async () => {
        const photo: any = await camera.takePictureAsync({base64: true});
        setPreviewVisible(true);
        setCapturedImage(photo);
    }
    const savePhoto = () => {
    }
    const retakePicture = () => {
        setCapturedImage(null)
        setPreviewVisible(false)
    }

    if (hasPermission === null) {
        return (
            <View
                style={{
                    flex: 1,
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                }}
            >
                <Text>{t('common.request_camera_permission')}...</Text>
            </View>
        );
    }

    if (hasPermission === false) {
        return (
            <View
                style={{
                    flex: 1,
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                }}
            >
                <Text>{t('common.no_access_camera')}</Text>
            </View>
        );
    }

    return (
        <KeyboardAvoidingComponent>
            <>
                <View
                    style={styles.container}
                >
                    <View style={styles.headerNav}>
                        <TouchableOpacity
                            style={styles.headerBtn}
                            onPress={() => {
                                navigation.goBack();
                            }}
                        >
                            <FontAwesome name='arrow-left' size={34} color={Colors.darkGray}/>
                        </TouchableOpacity>
                    </View>

                    {previewVisible && capturedImage ? (
                        <CameraPreview
                            photo={capturedImage}
                            savePhoto={savePhoto}
                            retakePicture={retakePicture}
                            buttonText={t('driver.reshoot')}
                        />
                    ) : (
                        <Camera
                            type='back'
                            style={styles.camera}
                            ref={(r) => {
                                camera = r
                            }}
                        >
                            <View style={styles.absoluteCameraBtn}>
                                <View style={styles.containerBtn}>
                                    <TouchableOpacity
                                        onPress={takePicture}
                                        style={styles.cameraBtn}
                                    />
                                </View>
                            </View>
                        </Camera>
                    )}
                </View>
                <View
                    style={{
                        backgroundColor: '#fff',
                        justifyContent: 'center',
                        alignItems: 'center',
                        paddingTop: 25
                    }}
                >
                    <Button
                        style={{marginTop: 10}}
                        outline
                        text={t('common.save')}
                        disabled={capturedImage === null}
                        onPress={() => {
                            route.params.onSaveToolItem(
                                route.params.item,
                                capturedImage?.base64,
                            );
                            navigation.goBack();
                        }}
                    />
                </View>
            </>
        </KeyboardAvoidingComponent>
    );
};

ReturnTool.propTypes = {
    navigation: propTypes.object.isRequired,
    qrScanResponse: propTypes.any,
    _setScanCode: propTypes.func,
    _searchQrInventCode: propTypes.func,
    _setAppError: propTypes.func,
};

export default connect(
    mapStateToProps,
    mapDispatchToProps,
)(ReturnTool);


const CameraPreview = ({photo, retakePicture, buttonText}: any) => {
    const {styles} = useStyle();
    return (
        <View
            style={styles.previewPhoto}
        >
            <ImageBackground
                source={{uri: photo && photo.uri}}
                style={{flex: 1}}
            >
                <View
                    style={styles.previewPhotoBtn}
                >
                    <Button
                        onPress={retakePicture}
                        style={styles.previewPhotoReTake}
                        text={buttonText}/>
                </View>
            </ImageBackground>
        </View>
    )
}