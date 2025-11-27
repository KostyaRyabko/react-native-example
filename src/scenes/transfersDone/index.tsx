import React, {useEffect, useRef, useState} from 'react';
import {connect} from 'react-redux';
import PropTypes from 'prop-types';
import {
    Image,
    Keyboard,
    SafeAreaView,
    ScrollView,
    Text, TextInput,
    TouchableOpacity,
    TouchableWithoutFeedback, useWindowDimensions,
    View,
} from 'react-native';
import {Entypo, FontAwesome} from '@expo/vector-icons';
import moment from 'moment';
import 'moment/locale/sv';
import {EventProvider} from 'react-native-outside-press';

import LocalizationContext from '../../context/LocalizationContext';
import {orderStyle} from './style';

import {confirmClothes, getTransfersInfo} from '../../actions/clothes';

import KeyboardAvoidingComponent from '../../components/KeyboardAvoidingComponent';
import CheckboxField from '../../components/CheckboxFieldNew';
import * as Linking from "expo-linking";
import {setLoadingVisible} from "../../actions/common";
import ListOfItemsModal from "./modals/listOfItems";

const mapStateToProps = (state) => {
    return {
        curOrderInfo: state.clothes.curOrderInfo,
    };
};

const mapDispatchToProps = (dispatch) => {
    return {
        _getTransfersInfo: (value) => dispatch(getTransfersInfo(value)),
        _confirmClothes: (value) => dispatch(confirmClothes(value)),
    };
};

const TransfersDone = ({
                           navigation,
                           route,
                           _getTransfersInfo,
                           _confirmClothes,
                           curOrderInfo,
                       }) => {
    const {styles, selectToolStyles, textInputStyles} = orderStyle();
    const {t} = React.useContext(LocalizationContext);
    const isMountedRef = useRef(null);
    const [order, setOrder] = useState<any>({
        id: null,
        date: null,
        object: null,
        customer: null,
        note: null,
        items: null,
        positions: null,
    });
    const [openAdditionalInfo, setOpenAdditionalInfo] = useState(false);
    const [isOpenList, setIsOpenList] = useState(false);

    useEffect(() => {
        isMountedRef.current = true;
        if (isMountedRef.current) {
            if (route.params && route.params.order) {
                getInfo(route.params.order);
            }
        }
        return () => {
            isMountedRef.current = false;
        };
    }, [route]);

    useEffect(() => {
        isMountedRef.current = true;
        if (isMountedRef.current) {
            let items = [];
            let _curOrderInfo = {...curOrderInfo};


            if (_curOrderInfo) {
                setOrder(_curOrderInfo);
            }
        }
        return () => {
            isMountedRef.current = false;
        };
    }, [curOrderInfo]);

    const getInfo = (order) => {
        const formData = new FormData();
        formData.append('id', order.id);
        _getTransfersInfo(formData);
    };

    const uniqueItems = order?.items?.clothes.reduce((unique, item) => {
        if (!unique.some(obj => obj.id === item.id)) {
            unique.push(item);
        }
        return unique;
    }, []);

    return (
        <KeyboardAvoidingComponent>
            <EventProvider>
                <ListOfItemsModal
                    t={t}
                    open={isOpenList}
                    items={order.clothAggregated}
                    setOpen={() => setIsOpenList(false)}
                />
                <SafeAreaView style={styles.container}>
                    <View style={styles.headerNav}>
                        <TouchableOpacity
                            style={styles.headerBtn}
                            onPress={() => {
                                navigation.navigate('ClotheListScreen');
                            }}
                        >
                            <Image source={require('../../assets/images/clothes/arrow_back.png')}
                                   style={{width: 24, height: 24}}/>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[styles.headerBtn, {marginRight: 10, paddingHorizontal: 5}]}
                            onPress={() => {
                                navigation.navigate('OrderHistoryScreen', {
                                    orderId: order.id,
                                });
                            }}
                        >
                            <Image source={require('../../assets/images/clothes/history.png')}
                                   style={{width: 24, height: 24}}/>
                        </TouchableOpacity>
                    </View>

                    {order && order.id !== null && order.object && (
                        <View style={{flex: 1}}>
                            <View style={styles.headerBar}>
                                <Text style={styles.headerTitle}>
                                    {t('order.title')} #{order.fake_id || order.id}
                                </Text>
                                {((order.note !== null && order.note !== '') || (order.customer_message)) && (
                                    <Image
                                        style={{width: 36, height: 36, resizeMode: 'contain', marginRight: 10}}
                                        source={require('../../assets/images/clothes/newMessage.png')}
                                    />
                                )}
                            </View>

                            <View style={styles.headerInfo}>
                                <View style={{...styles.objectData, width: '100%'}}>
                                    <View style={{flexDirection: 'row', paddingVertical: 6}}>
                                        <Image
                                            style={{width: 20, height: 20, resizeMode: 'contain', marginRight: 10}}
                                            source={require('../../assets/images/clothes/date.png')}
                                        />
                                        <Text
                                            style={styles.noteText}>{moment(order.created_at).format('DD MMM YYYY')}</Text>
                                    </View>
                                    <View style={{flexDirection: 'row', paddingVertical: 6}}>
                                        <Image
                                            style={{width: 20, height: 20, resizeMode: 'contain', marginRight: 10}}
                                            source={require('../../assets/images/clothes/transfers.png')}
                                        />
                                        <Text
                                            style={styles.noteText}>{`${t('clothes.products')}: ${uniqueItems.length + order?.items?.transfer.length}`}</Text>
                                    </View>
                                    <View style={{
                                        flexDirection: 'row',
                                        paddingVertical: 6,
                                        justifyContent: 'space-between',
                                        width: '100%'
                                    }}>
                                        <View style={{flexDirection: 'row'}}>
                                            <Image
                                                style={{width: 20, height: 20, resizeMode: 'contain', marginRight: 10}}
                                                source={require('../../assets/images/clothes/contacts.png')}
                                            />
                                            <View style={{flexDirection: 'row'}}>
                                                <Text style={styles.noteText}>{`${order.contact_name} - `}</Text>
                                                <TouchableOpacity
                                                    onPress={() => {
                                                        const phoneNumber = order.contact_phone.replace(/[\s-]/g, '');
                                                        Linking.openURL(`tel:${phoneNumber}`);
                                                    }}
                                                >
                                                    <Text
                                                        style={{...styles.noteText, textDecorationLine: 'underline'}}
                                                    >
                                                        {order.contact_phone}
                                                    </Text>
                                                </TouchableOpacity>
                                            </View>
                                        </View>
                                        <TouchableWithoutFeedback
                                            onPress={() => setOpenAdditionalInfo(!openAdditionalInfo)}>
                                            <Image
                                                style={{
                                                    width: 20,
                                                    height: 20,
                                                    resizeMode: 'contain',
                                                    marginRight: 10,
                                                    transform: [{rotate: openAdditionalInfo ? '180deg' : '0deg'}]
                                                }}
                                                source={require('../../assets/images/clothes/arrowDown.png')}
                                            />
                                        </TouchableWithoutFeedback>
                                    </View>
                                    {openAdditionalInfo && (
                                        <View style={{marginTop: 12}}>
                                            <Text
                                                style={{...styles.subTitleNote}}>{t('clothes.additionalInformation')}</Text>
                                            <View style={{flexDirection: 'row', paddingVertical: 6}}>
                                                <Image
                                                    style={{
                                                        width: 20,
                                                        height: 20,
                                                        resizeMode: 'contain',
                                                        marginRight: 10
                                                    }}
                                                    source={require('../../assets/images/clothes/homeInsurance.png')}
                                                />
                                                <Text
                                                    style={styles.noteText}>{`${order.object.code} - ${order.object.address}`}</Text>
                                            </View>
                                            <View style={{flexDirection: 'row'}}>
                                                <Image
                                                    style={{
                                                        width: 20,
                                                        height: 20,
                                                        resizeMode: 'contain',
                                                        marginRight: 10
                                                    }}
                                                    source={require('../../assets/images/clothes/contacts.png')}
                                                />
                                                <View style={{flexDirection: 'row'}}>
                                                    <Text style={styles.noteText}>{`${order.customer.name} - `}</Text>
                                                    <TouchableOpacity
                                                        onPress={() => {
                                                            const phoneNumber = order.contact_phone.replace(/[\s-]/g, '');
                                                            Linking.openURL(`tel:${phoneNumber}`);
                                                        }}
                                                    >
                                                        <Text
                                                            style={{...styles.noteText, textDecorationLine: 'underline'}}
                                                        >
                                                            {order.contact_phone}
                                                        </Text>
                                                    </TouchableOpacity>
                                                </View>
                                            </View>
                                            {order.note !== null && order.note !== '' && (
                                                <>
                                                    <Text style={{
                                                        ...styles.subTitleNote,
                                                        paddingTop: 12,
                                                        paddingBottom: 8,
                                                    }}>{t('driver.note')}</Text>
                                                    <View style={styles.noteWrapper}>
                                                        <Text style={styles.noteText}>{order.note}</Text>
                                                    </View>
                                                </>
                                            )}
                                            {order.customer_message && (
                                                <>
                                                    <Text style={{
                                                        ...styles.subTitleNote,
                                                        paddingTop: 12,
                                                        paddingBottom: 8
                                                    }}>{t('driver.customer_note')}</Text>
                                                    <View style={styles.noteWrapper}>
                                                        <Text style={styles.noteText}>{order?.customer_message}</Text>
                                                    </View>
                                                </>
                                            )}
                                        </View>
                                    )}
                                </View>
                            </View>

                            <ScrollView style={styles.list} bounces={false}>
                                <View style={styles.content}>
                                    <Text style={styles.title}>{t('clothes.cloth')}</Text>
                                    {JSON.parse(order?.shelves_list)?.length > 0 && JSON.parse(order?.shelves_list).map((item, index) => (
                                        <View key={index} style={styles.item}>
                                            <Text
                                                style={{...styles.noteText, fontWeight: '700', marginBottom: 10}}>{`${t('clothes.package')} #${index + 1}`}</Text>
                                            <Text style={styles.noteText}>
                                                {item?.label && (
                                                    <>
                                                        {`${t('clothes.shelf')}: `}
                                                        <Text
                                                            style={{...styles.noteText, fontWeight: '700'}}>{item.label}</Text>
                                                    </>
                                                )}
                                            </Text>
                                        </View>
                                    ))}
                                    <TouchableOpacity onPress={() => setIsOpenList(true)}>
                                        <View style={{
                                            ...styles.item,
                                            justifyContent: 'space-between',
                                            flexDirection: 'row',
                                            alignItems: 'center'
                                        }}>
                                            <View
                                                style={{...styles.buttonPreview}}>
                                                <Image
                                                    source={require('../../assets/images/clothes/transfersDoneProduct.png')}
                                                    style={{
                                                        width: 18,
                                                        height: 18,
                                                        resizeMode: 'contain',
                                                        marginRight: 10
                                                    }}/>
                                                <Text
                                                    style={{
                                                        ...styles.buttonPreviewText,
                                                        textDecorationLine: 'none'
                                                    }}>
                                                    <>
                                                        {`${t('clothes.listOfItems')}: `}
                                                        <Text
                                                            style={{...styles.buttonPreviewText, fontWeight: '700'}}>{Object.keys(order?.clothAggregated)?.length || '0'}</Text>
                                                    </>
                                                </Text>
                                            </View>
                                            <Image
                                                source={require('../../assets/images/clothes/arrowRight.png')}
                                                style={{
                                                    width: 18,
                                                    height: 18,
                                                    resizeMode: 'contain',
                                                    marginRight: 10
                                                }}/>
                                        </View>
                                    </TouchableOpacity>
                                </View>
                            </ScrollView>
                        </View>
                    )}
                </SafeAreaView>
            </EventProvider>
        </KeyboardAvoidingComponent>
    );
};

TransfersDone.propTypes = {
    navigation: PropTypes.object.isRequired,
    route: PropTypes.object.isRequired,
    _getTransfersInfo: PropTypes.func,
    _confirmClothes: PropTypes.func,
    curOrderInfo: PropTypes.object,
};

export default connect(mapStateToProps, mapDispatchToProps)(TransfersDone);
