import React, {useState, useEffect, useRef} from 'react';
import {connect} from 'react-redux';
import propTypes from 'prop-types';
import {Text, View, TouchableOpacity, ImageBackground, Image, TouchableWithoutFeedback} from 'react-native';
import {BarCodeScanner} from 'expo-barcode-scanner';
import * as ScreenOrientation from 'expo-screen-orientation';
import { CameraView, FlashMode } from 'expo-camera';
import * as ImageManipulator from 'expo-image-manipulator';
import * as MediaLibrary from 'expo-media-library';
import * as FileSystem from 'expo-file-system';
import * as ImagePicker from 'expo-image-picker';

import LocalizationContext from '../../context/LocalizationContext';

import Button from '../../components/Button';

import {getCart} from '../../selectors';

import KeyboardAvoidingComponent from '../../components/KeyboardAvoidingComponent';
import {useStyle} from './style';
import {FontAwesome} from "@expo/vector-icons";
import {Colors} from "../../styles";

const mapStateToProps = (state: any) => {
    return {
        qrScanResponse: state.search.qrScanResponse,
        curStockScreen: state.search.curStockScreen,
        cartItems: getCart(state),
    };
};

const mapDispatchToProps = (dispatch: any) => {
    return {};
};

let camera: Camera

const PhotoDelivery = ({
                           navigation,
                           route,
                       }) => {
        const {styles} = useStyle();
        const {t} = React.useContext(LocalizationContext);
        const isMountedRef = useRef(false);
        const [hasPermission, setHasPermission] = useState('');
        const [previewVisible, setPreviewVisible] = React.useState(false);
        const [capturedImage, setCapturedImage] = React.useState<any>(null);
        const [flashMode, setFlashMode] = useState(FlashMode?.off);
        const [lastPhotoUri, setLastPhotoUri] = useState(null);
        const [isFromGallery, setIsFromGallery] = useState(false);
        const [isPermissionLibrary, setIsPermissionLibrary] = useState(null);

        useEffect(() => {
            (async () => {
                await onRequestLibrary();
                const {status} = await BarCodeScanner.requestPermissionsAsync();
                setHasPermission(status === 'granted');
                await checkMediaLibraryPermission();
                await ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.PORTRAIT_UP);
            })();
            return async () => {
                await ScreenOrientation.unlockAsync();
            };
        }, []);

        const checkMediaLibraryPermission = async () => {
            const {status} = await MediaLibrary.getPermissionsAsync();
            setIsPermissionLibrary(status);
        };

        const requestMediaLibraryPermission = async () => {
            const {status} = await MediaLibrary.requestPermissionsAsync();
            setIsPermissionLibrary(status);
            return status;
        };

        const onRequestLibrary = async () => {
            const {status} = await MediaLibrary.requestPermissionsAsync();
            setIsPermissionLibrary(status);

            if (status === 'granted') {
                const album = await MediaLibrary.getAssetsAsync({
                    first: 1,
                    mediaType: MediaLibrary.MediaType.photo,
                });
                if (album.assets.length > 0) {
                    setLastPhotoUri(album.assets[0].uri);
                }
            }
        }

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
            try {
                const photo = await camera.takePictureAsync({base64: true});

                const compressedPhoto = await ImageManipulator.manipulateAsync(
                    photo.uri,
                    [{resize: {width: 800}}],
                    {compress: 0.7, format: ImageManipulator.SaveFormat.JPEG, base64: true},
                );

                const rotatedPhoto = await ImageManipulator.manipulateAsync(
                    compressedPhoto.uri,
                    [{rotate: 0}],
                    {format: ImageManipulator.SaveFormat.JPEG, base64: true}
                );
                setIsFromGallery(false);
                setPreviewVisible(true);
                setCapturedImage(rotatedPhoto);
            } catch (error) {
                console.log(error);
            }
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

        const toggleFlash = () => {
            if (flashMode === FlashMode?.off) {
                setFlashMode(FlashMode?.on);
            } else if (flashMode === FlashMode?.on) {
                setFlashMode(FlashMode?.auto);
            } else if (flashMode === FlashMode?.auto) {
                setFlashMode(FlashMode?.off);
            }
        };

        const flashIcons = {
            [FlashMode?.on]: require('../../assets/images/flashOn.png'),
            [FlashMode?.off]: require('../../assets/images/flashOff.png'),
            [FlashMode?.auto]: require('../../assets/images/flashAuto.png'),
        };

        const pickImageFromGallery = async () => {
            let result = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ImagePicker.MediaTypeOptions.Images,
                quality: 1,
                base64: true,
            });

            if (!result.cancelled) {
                const compressedPhoto = await ImageManipulator.manipulateAsync(
                    result.assets[0].uri,
                    [{resize: {width: 800}}],
                    {compress: 0.7, format: ImageManipulator.SaveFormat.JPEG, base64: true}
                );

                setIsFromGallery(true);
                setCapturedImage(compressedPhoto);
                setPreviewVisible(true);
            }
        };

        // const savePhotoToLibrary = async () => {
        //     if (capturedImage && !isFromGallery) {
        //         try {
        //             const asset = await MediaLibrary.createAssetAsync(capturedImage.uri);
        //             const albumName = "COT";
        //             let album = await MediaLibrary.getAlbumAsync(albumName);
        //
        //             if (album) {
        //                 await MediaLibrary.addAssetsToAlbumAsync([asset], album.id, false);
        //             } else {
        //                 await MediaLibrary.createAlbumAsync(albumName, asset, false);
        //             }
        //         } catch (error) {
        //             console.error("Error saving photo: ", error);
        //         }
        //     }
        //     route.params.onSavePhoto(
        //         [capturedImage?.base64],
        //     );
        //     navigation.goBack();
        // };
        const savePhotoToLibrary = async () => {
            if (capturedImage && !isFromGallery) {
                try {
                    try {
                        const asset = await MediaLibrary.createAssetAsync(capturedImage.uri);
                        const existingFolder = await MediaLibrary.getAlbumAsync('COT');
                        if (!existingFolder) {
                            await MediaLibrary.createAlbumAsync(
                                'COT',
                                asset,
                                true
                            );
                            await FileSystem.deleteAsync(capturedImage.uri);
                        } else {
                            await MediaLibrary.addAssetsToAlbumAsync(asset, existingFolder.id, true);
                            await FileSystem.deleteAsync(capturedImage.uri);
                        }
                    } catch (error) {
                        console.error("Error saving photo: ", error);
                    }
                } catch (e) {
                    console.log(e);
                }
            }
            route.params.onSavePhoto(
                [capturedImage?.base64],
            );
            navigation.goBack();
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
                            <CameraView
                                facing='back'
                                responsiveOrientationWhenOrientationLocked
                                flash={flashMode}
                                style={styles.camera}
                                ref={(r) => {
                                    camera = r
                                }}
                            >
                                <View style={styles.absoluteCameraBtn}>
                                    <View
                                        style={{...styles.containerBtn}}>
                                        <TouchableWithoutFeedback onPress={toggleFlash}>
                                            <Image source={flashIcons[flashMode]} style={styles.flashIcon}/>
                                        </TouchableWithoutFeedback>
                                        <TouchableOpacity
                                            onPress={takePicture}
                                            style={styles.cameraBtn}
                                        />
                                        <TouchableOpacity onPress={pickImageFromGallery}>
                                            {lastPhotoUri ? (
                                                <View style={styles.galleryPick}>
                                                    <Image
                                                        source={{uri: lastPhotoUri}}
                                                        style={{width: 30, height: 30, resizeMode: 'contain'}}
                                                    />
                                                </View>
                                            ) : (
                                                <Image
                                                    source={require('../../assets/images/pickGallery.png')}
                                                    style={{width: 40, height: 40}}
                                                />
                                            )}
                                        </TouchableOpacity>
                                    </View>
                                </View>
                            </CameraView>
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
                            onPress={savePhotoToLibrary}
                        />
                    </View>
                </>
            </KeyboardAvoidingComponent>
        );
    }
;

PhotoDelivery.propTypes = {
    navigation: propTypes.object.isRequired,
    qrScanResponse: propTypes.any,
};

export default connect(
    mapStateToProps,
    mapDispatchToProps,
)(PhotoDelivery);


const CameraPreview = ({photo, retakePicture, savePhoto, buttonText}: any) => {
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