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
    Platform,
    Image, useWindowDimensions
} from 'react-native';
import GestureRecognizer from 'react-native-swipe-gestures';

import LocalizationContext from '../../context/LocalizationContext';
import {Entypo, FontAwesome} from '@expo/vector-icons';

import {deliveryStyle} from './style';
import {Colors} from '../../styles';

import {setLoadingVisible} from '../../actions/common';
import {driverDeliver2v} from '../../actions/driver';
import {getSellerContacts} from '../../actions/seller';

import KeyboardAvoidingComponent from '../../components/KeyboardAvoidingComponent';
import Button from '../../components/Button';
import TextField from '../../components/TextField';
import {modalStyle} from "../driverPick/style";
import Autocomplete from "../../components/Autocomplete";

const mapStateToProps = (state) => {
    return {
        loadingVisible: state.common.loadingVisible,
        contacts: state.seller.contacts,
    };
};

const mapDispatchToProps = (dispatch) => {
    return {
        _setLoadingVisible: (value) => dispatch(setLoadingVisible(value)),
        _driverDeliver2v: (value) => dispatch(driverDeliver2v(value)),
        _getSellerContacts: (value) => dispatch(getSellerContacts(value)),
    };
};

const ConfirmDeliveryScreen = ({
                                   navigation,
                                   route,
                                   _driverDeliver2v,
                                   loadingVisible,
                                   _setLoadingVisible,
                                   _getSellerContacts,
                                   contacts,
                               }) => {
    const {styles, textInputStyles, selectStyles} = deliveryStyle();
    const {modalStyles} = modalStyle();
    const {width, height} = useWindowDimensions();
    const {t} = React.useContext(LocalizationContext);
    const isMountedRef = useRef(null);
    const [contactId, setContactId] = useState(null);
    const [photo, setPhoto] = useState([]);
    const [open, setOpen] = useState(false);
    const [contactInput, setContactInput] = useState('');
    const [comment, setComment] = useState('');
    const [showPhoto, setShowPhoto] = useState(false);
    const [contactShowList, setContactShowList] = useState(false);
    const [autocompleteFilter, setAutocompleteFilter] = useState('');
    const [currentPhoto, setCurrentPhoto] = useState('');
    const [order, setOrder] = useState({
        id: null,
        date: null,
        object: {
            code: null,
            name: null,
        },
        items: {
            loan: [],
            material: [],
            tool: [],
        },
        note: null,
        status: null,
        positions: null,
        city: null,
        zip: null,
        address: null,
        contact_name: null,
        contact_email: null,
        contact_phone: null,
    });

    useEffect(() => {
        isMountedRef.current = true;
        if (isMountedRef.current) {
            if (route.params && route.params.order) {
                const formData = new FormData();
                formData.append('customerId', route.params.order.customer.id);
                _getSellerContacts(formData);
                setOrder(route.params.order);
            }
        }
        return () => {
            isMountedRef.current = false;
        };
    }, [route]);

    const confirmDelivery2v = async () => {
        _setLoadingVisible(true);
        const formData = new FormData();
        formData.append('id', order.id);

        if (contactId !== null && contactId !== undefined) {
            formData.append('contactId', contactId);
        }
        if (comment !== '') {
            formData.append('comment', comment);
        }
        if (photo && photo.length > 0) {
            photo.forEach((item) => {
                let _value = 'data:image/png;base64,' + item.toString();
                formData.append('photo[]', _value);
            });
        }
        _setLoadingVisible(false);
        _driverDeliver2v(formData);
    };

    const parseSelectData = (data: any) => {
        const parseData = [];
        contactsSort(data).forEach((item) => {
            if (autocompleteFilter === '' || item.name.toLowerCase().includes(autocompleteFilter.toLowerCase())) {
                parseData.push({label: item.name, value: item.name});
            }
        });
        return parseData;
    };

    const contactsSort = (data) => data.sort((a, b) => a.name.toLowerCase().localeCompare(b.name.toLowerCase()));

    const onSavePhoto = (item) => setPhoto([...photo, item]);

    const onDeletePhoto = (index) => {
        let _photo = photo;
        _photo.splice(index, 1);
        setPhoto([..._photo]);
    };

    const getIcon = () => {
        return (<View style={styles.listIcon}>
            <FontAwesome
                name='list'
                size={26}
                color={Colors.darkGray}
            />
        </View>)
    };

    return (
        <KeyboardAvoidingComponent>
            <SafeAreaView style={styles.container}>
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

                <Modal visible={open} transparent>
                    <View style={modalStyles.modalWrapper}>
                        <View style={modalStyles.modalContent}>

                            <TextField
                                style={{input: {height: 50}}}
                                width={width - 80}
                                multiline={false}
                                value={contactInput}
                                placeholder={t('driver.inputContact')}
                                onChange={(value) => setContactInput(value)}
                            />
                            <View style={{...modalStyles.buttonsWrapper, marginTop: 0}}>
                                <Button
                                    small
                                    style={{...modalStyles.button, width: 100}}
                                    disabled={contactInput === ''}
                                    text={t('driver_pick.confirm')}
                                    onPress={() => {
                                        contacts.push({
                                            id:0,
                                            email:'',
                                            name:contactInput,
                                            phone:''
                                        });
                                        setContactId(contactInput);
                                        setContactInput('');
                                        setOpen(false);
                                    }}
                                />

                                <Button
                                    small
                                    style={{...modalStyles.button, width: 100}}
                                    text={t('common.cancel')}
                                    onPress={() => {
                                        setContactInput('');
                                        setOpen(false);
                                    }}
                                />
                            </View>
                        </View>
                    </View>
                </Modal>

                <ScrollView bounces={false}>
                    <View style={styles.containerInner}>
                        {order && (
                            <View>
                                <View style={styles.headerBar}>
                                    <View style={styles.headerRow}>
                                        <Text style={styles.headerTitle}>
                                            {t('orders.title')} #{order.fake_id || order.id}
                                        </Text>
                                        <Text style={styles.date}>{order.date}</Text>
                                    </View>
                                    <View style={styles.headerRow}>
                                        <View>
                                            <Text style={styles.objectTitle}>
                                                {order.object.code} {order.object.name}
                                            </Text>
                                            <Text style={styles.objectTitle}>{order.address}</Text>
                                        </View>
                                    </View>
                                </View>

                                <View style={{flexDirection: 'row', alignItems: 'flex-start'}}>
                                    <Autocomplete
                                        value={contactId}
                                        showList={contactShowList}
                                        width={width - 80}
                                        onChange={(value) => {
                                            setAutocompleteFilter(value);
                                        }}
                                        onFocus={() => {
                                            setContactShowList(true);
                                        }}
                                        items={parseSelectData(contacts)}
                                        placeholder={t('driver.selectContact')}
                                        onItemSelect={(item) => {
                                            setContactShowList(false);
                                            setContactId(item.value);
                                        }}
                                    />
                                    <View style={{height: Platform.OS === 'ios' ? 45 : 30, marginLeft: 5, marginTop: 10}}>
                                        <TouchableWithoutFeedback onPress={() => setOpen(true)}>
                                            <Entypo
                                                name="circle-with-plus"
                                                size={26}
                                                color={Colors.darkGray}
                                            />
                                        </TouchableWithoutFeedback>
                                    </View>
                                </View>

                                <View style={styles.rowPhoto}>
                                    <Text>{t('driver.photo')}</Text>
                                    <View style={{flexDirection: 'row', alignItems: 'center'}}>
                                        <TouchableWithoutFeedback onPress={() => {
                                            navigation.navigate('PhotoDeliveryScreen', {
                                                onSavePhoto
                                            });
                                        }}>
                                            <FontAwesome
                                                name='camera'
                                                size={24}
                                                color={Colors.darkGray}
                                                style={{marginRight: 10}}
                                            />
                                        </TouchableWithoutFeedback>
                                    </View>
                                </View>

                                {photo !== null && photo.length > 0 && (
                                    <View style={styles.gridPhoto}>
                                        {photo.map((item, index) => <View>
                                            <View key={index} style={styles.previewPhoto}>
                                                <TouchableWithoutFeedback onPress={() => {
                                                    setCurrentPhoto(item);
                                                    setShowPhoto(true);
                                                }}>
                                                    <Image
                                                        source={{ uri: `data:image/png;base64,${item}`}}
                                                        style={styles.previewPhoto}
                                                    />
                                                </TouchableWithoutFeedback>
                                                <View style={styles.deletePhoto}>
                                                    <TouchableWithoutFeedback
                                                        onPress={() => onDeletePhoto(index)}>
                                                        <Entypo name="cross" size={34} color={Colors.red}/>
                                                    </TouchableWithoutFeedback>
                                                </View>
                                            </View>
                                        </View>)}
                                    </View>
                                )}

                                {photo !== null && photo.length > 0 && (
                                    <GestureRecognizer onSwipeDown={() => setShowPhoto(false)}>
                                        <Modal visible={showPhoto}>
                                            <View style={styles.modalShowPhoto}>
                                                <Image
                                                    source={{ uri: `data:image/png;base64,${currentPhoto}`}}
                                                    style={styles.fullShowPhoto}
                                                />
                                            </View>
                                        </Modal>
                                    </GestureRecognizer>
                                )}

                                <TextField
                                    style={textInputStyles}
                                    width={Platform.OS === 'ios' && width > height ? width - 140 : width - 40}
                                    multiline={true}
                                    value={comment}
                                    placeholder={t('driver.enter_comment')}
                                    onChange={(value) => {
                                        setComment(value);
                                    }}
                                />
                            </View>
                        )}

                        <Button
                            small
                            style={styles.button}
                            disabled={
                                loadingVisible ||
                                !order ||
                                order.id === null ||
                                ((contactId === null || contactId === '' || contactId === undefined)
                                    && comment === '' && contactInput === ''
                                )
                            }
                            text={t('driver_pick.confirm')}
                            onPress={() => {
                                confirmDelivery2v();
                            }}
                        />
                    </View>
                </ScrollView>
            </SafeAreaView>
        </KeyboardAvoidingComponent>
    );
};

ConfirmDeliveryScreen.propTypes = {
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
)(ConfirmDeliveryScreen);
