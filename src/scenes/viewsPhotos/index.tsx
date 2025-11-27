import React, {useEffect, useRef, useState} from 'react';
import {connect} from 'react-redux';
import PropTypes from 'prop-types';
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    SafeAreaView,
    TouchableWithoutFeedback,
    Modal,
    Image, useWindowDimensions
} from 'react-native';
import GestureRecognizer from 'react-native-swipe-gestures';
import * as ImagePicker from 'expo-image-picker';
import * as ImageManipulator from 'expo-image-manipulator';

import LocalizationContext from '../../context/LocalizationContext';
import {Entypo, FontAwesome} from '@expo/vector-icons';

import {galleryStyle} from './style';
import {Colors} from '../../styles';

import KeyboardAvoidingComponent from '../../components/KeyboardAvoidingComponent';
import Tabs from "../../components/Tabs.component";
import Button from "../../components/Button";
import {Menu} from "react-native-material-menu";

const mapStateToProps = (state) => {
    return {
        loadingVisible: state.common.loadingVisible,
    };
};

const mapDispatchToProps = () => {
    return {};
};

const ViewsPhotoScreen = ({
                              navigation,
                              route,
                              _setLoadingVisible,
                              _getSellerContacts,
                          }) => {
    const {styles} = galleryStyle();
    const {height} = useWindowDimensions();
    const {t} = React.useContext(LocalizationContext);
    const isMountedRef = useRef(null);
    const [photo, setPhoto] = useState([]);
    const [showPhoto, setShowPhoto] = useState(false);
    const [showOtherPhoto, setShowOtherPhoto] = useState(false);
    const [currentPhoto, setCurrentPhoto] = useState('');
    const [driverPhoto, setDriverPhoto] = useState([]);
    const [stockPhoto, setStockPhoto] = useState([]);
    const [activeTab, setActiveTab] = useState('driver');
    const [visible, setVisible] = useState(false);
    const [order, setOrder] = useState({
        id: null,
        date: null,
        status: null,
        type: null,
        comments: null,
    });
    const photosTabs = [
        {
            title: 'tabs.driver',
            value: 'driver',
        },
        {
            title: 'tabs.lager',
            value: 'stock',
        },
    ];

    useEffect(() => {
        isMountedRef.current = true;
        if (isMountedRef.current && route.params.order) {
            setOrder(route.params.order);
            setPhoto(route.params.photo);
            if (route.params.order.images) {
                let driver = [];
                let stock = [];
                route.params.order.images.forEach((image) => {
                    if (image.creator_type === 'personal') stock = [...stock, image];
                    else driver = [...driver, image];
                });
                if(route.params.order.status === 10) setActiveTab('clothes')
                setStockPhoto(stock);
                setDriverPhoto(driver);
            }
        }
        return () => {
            isMountedRef.current = false;
        };
    }, [route]);

    const pickImage = async () => {
        const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
        if (permissionResult.granted === false) {
            alert("You've refused to allow this app to access your photos!");
            return;
        }

        let pickerResult = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            allowsMultipleSelection: true,
            base64: true,
        });
        toggleMenu();

        if (!pickerResult.cancelled) {
            const newPhotosBase64 = [];
            for (const item of pickerResult.assets) {
                const compressedPhoto = await ImageManipulator.manipulateAsync(
                    item.uri,
                    [{resize: {width: 800}}],
                    {compress: 0.7, format: ImageManipulator.SaveFormat.JPEG, base64: true}
                );
                newPhotosBase64.push(compressedPhoto.base64);
            }
            setPhoto([...photo, ...newPhotosBase64]);
        }
    };

    const onSavePhoto = (item) => {
        setPhoto([...photo, item]);
    }

    const onDeletePhoto = (index) => {
        let _photo = photo;
        _photo.splice(index, 1);
        setPhoto([..._photo]);
    };

    const isComment = () => order?.comments &&
        (activeTab === 'driver' && (order.comments.descriptionDriver || order.comments.description) ||
            (activeTab === 'stock' && (order.comments.descriptionPersonal)));

    const toggleMenu = () => setVisible(!visible);

    const isStock = () => ((order.status !== 1 || (order.status === 1 && order.type === 2)) && (activeTab === 'stock'));

    return (
        <KeyboardAvoidingComponent>
            <SafeAreaView style={styles.container}>
                <View style={styles.headerNav}>
                    {(order.status !== 1 || (order.status === 1 && order.type === 2)) && (
                        <TouchableOpacity
                            style={styles.headerBtn}
                            onPress={() => {
                                if ((order.status === 1 && order.type !== 2 || order.status === 10)) route.params.onSavePhotoFromGallery([...photo]);
                                navigation.goBack();
                            }}
                        >
                            <FontAwesome name='arrow-left' size={34} color={Colors.darkGray}/>
                        </TouchableOpacity>
                    )}
                    <View style={styles.headerBar}>
                        <Text style={styles.headerTitle}>
                            {t('orders.title')} #{order.fake_id || order.id}
                        </Text>
                    </View>
                </View>

                {((order.status !== 1 || (order.status === 1 && order.type === 2)) && order.status !== 10) && (
                    <Tabs
                        tabs={photosTabs}
                        activeTab={activeTab}
                        onSelect={setActiveTab}
                    />
                )}

                <ScrollView bounces={false}>
                    <View style={styles.containerInner}>
                        {order && (
                            <View>
                                {isComment() && (
                                    <View style={{marginBottom: 20}}>
                                        <Text style={styles.titleComment}>
                                            {t('common.comment')}
                                        </Text>

                                        <View style={styles.commentBlock}>
                                            <Text style={styles.comment}>{
                                                activeTab === 'driver' ?
                                                    (order.comments?.descriptionDriver || order.comments?.description) :
                                                    order.comments?.descriptionPersonal
                                            }</Text>
                                        </View>
                                    </View>
                                )}
                                <View style={styles.gridPhoto}>
                                    {(order.status === 1 && order.type !== 2 || order.status === 10) && (
                                        <View style={styles.gridPhoto}>
                                            <TouchableWithoutFeedback onPress={toggleMenu}>
                                                <View style={{...styles.addPhoto}}>
                                                    <FontAwesome name="plus" size={28} color="#C1C1C1"/>
                                                    <Menu
                                                        visible={visible}
                                                        onRequestClose={toggleMenu}
                                                        style={{width: '60%'}}
                                                    >
                                                        <TouchableWithoutFeedback onPress={pickImage}>
                                                            <View style={styles.menuItem}>
                                                                <Image
                                                                    source={require('../../assets/images/gallery.png')}
                                                                    style={styles.menuIcon}/>
                                                                <Text
                                                                    style={styles.menuItemText}>{t('common.choose_photo')}</Text>
                                                            </View>
                                                        </TouchableWithoutFeedback>
                                                        <TouchableWithoutFeedback onPress={() => {
                                                            toggleMenu();
                                                            navigation.navigate('PhotoDeliveryScreen', {
                                                                onSavePhoto
                                                            });
                                                        }}>
                                                            <View style={styles.menuItem}>
                                                                <Image source={require('../../assets/images/photo.png')}
                                                                       style={styles.menuIcon}/>
                                                                <Text
                                                                    style={styles.menuItemText}>{t('common.take_photo')}</Text>
                                                            </View>
                                                        </TouchableWithoutFeedback>
                                                    </Menu>
                                                </View>
                                            </TouchableWithoutFeedback>
                                            {(photo !== null && photo?.length > 0) && photo.map((item, index) => <View
                                                key={index} style={styles.previewPhoto}>
                                                <TouchableWithoutFeedback onPress={() => {
                                                    setCurrentPhoto(item);
                                                    setShowPhoto(true);
                                                }}>
                                                    <Image
                                                        source={{uri: `data:image/png;base64,${item}`}}
                                                        style={styles.previewPhoto}
                                                    />
                                                </TouchableWithoutFeedback>
                                                <View style={styles.deletePhoto}>
                                                    <TouchableWithoutFeedback
                                                        onPress={() => onDeletePhoto(index)}>
                                                        <Entypo name="cross" size={34} color={Colors.red}/>
                                                    </TouchableWithoutFeedback>
                                                </View>
                                            </View>)}
                                        </View>)}
                                    {(order.status !== 1 || (order.status === 1 && order.type === 2)) && activeTab === 'driver' ? driverPhoto?.length ? driverPhoto.map((item, index) =>
                                        <View>
                                            <View key={index} style={styles.previewPhoto}>
                                                <TouchableWithoutFeedback onPress={() => {
                                                    setCurrentPhoto(item.url);
                                                    setShowOtherPhoto(true);
                                                }}>
                                                    <Image
                                                        source={{uri: item.url}}
                                                        style={styles.previewPhoto}
                                                    />
                                                </TouchableWithoutFeedback>
                                            </View>
                                        </View>) : <Text style={styles.headerTitle}>
                                        {t('order.emptyPhoto')}
                                    </Text> : null}
                                    {isStock() ? stockPhoto?.length ? stockPhoto.map((item, index) =>
                                        <View>
                                            <View key={index} style={styles.previewPhoto}>
                                                <TouchableWithoutFeedback onPress={() => {
                                                    setCurrentPhoto(item.url);
                                                    setShowOtherPhoto(true);
                                                }}>
                                                    <Image
                                                        source={{uri: item.url}}
                                                        style={styles.previewPhoto}
                                                    />
                                                </TouchableWithoutFeedback>
                                            </View>
                                        </View>) : <Text style={styles.headerTitle}>
                                        {t('order.emptyPhoto')}
                                    </Text> : null}
                                </View>
                                {photo !== null && photo?.length > 0 && (
                                    <GestureRecognizer onSwipeDown={() => setShowPhoto(false)}>
                                        <Modal visible={showPhoto}>
                                            <View style={styles.modalShowPhoto}>
                                                <Image
                                                    source={{uri: `data:image/png;base64,${currentPhoto}`}}
                                                    style={styles.fullShowPhoto}
                                                />
                                            </View>
                                        </Modal>
                                    </GestureRecognizer>
                                )}
                                <GestureRecognizer onSwipeDown={() => setShowOtherPhoto(false)}>
                                    <Modal visible={showOtherPhoto}>
                                        <View style={styles.modalShowPhoto}>
                                            <Image
                                                source={{uri: currentPhoto}}
                                                style={styles.fullShowPhoto}
                                            />
                                        </View>
                                    </Modal>
                                </GestureRecognizer>
                            </View>
                        )}
                        {(order.status === 1 && order.type !== 2 || order.status === 10) && (
                            <View style={{justifyContent: 'flex-end',}}>
                                <Button
                                    small
                                    style={styles.button}
                                    text={t('order.saveAndBack')}
                                    onPress={() => {
                                        if ((order.status === 1 && order.type !== 2 || order.status === 10)) route.params.onSavePhotoFromGallery([...photo]);
                                        navigation.goBack();
                                    }}
                                />
                            </View>
                        )}
                    </View>
                </ScrollView>
            </SafeAreaView>
        </KeyboardAvoidingComponent>
    );
};

ViewsPhotoScreen.propTypes = {
    navigation: PropTypes.object.isRequired,
    route: PropTypes.object.isRequired,
    _setLoadingVisible: PropTypes.func,
    _driverDeliver2v: PropTypes.func,
    _getSellerContacts: PropTypes.func,
    loadingVisible: PropTypes.bool,
    contacts: PropTypes.array,
};

export default connect(
    mapStateToProps,
    mapDispatchToProps,
)(ViewsPhotoScreen);
