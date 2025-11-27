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
import {Colors} from '../../styles';

import {getData, removeData, storeData} from '../../services/localStorage';

import {getTransfersInfo} from '../../actions/clothes';

import KeyboardAvoidingComponent from '../../components/KeyboardAvoidingComponent';
import SelectField from '../../components/SelectField';
import TextField from '../../components/TextField';
import CheckboxField from '../../components/CheckboxFieldNew';
import Button from '../../components/ButtonNew';
import AutocompleteInput from "../../components/AutocompleteInput";
import * as Linking from "expo-linking";
import {confirmTransfer} from "../../actions/clothes";
import {setLoadingVisible} from "../../actions/common";

const mapStateToProps = (state) => {
    return {
        curOrderInfo: state.clothes.curOrderInfo,
    };
};

const mapDispatchToProps = (dispatch) => {
    return {
        _getTransfersInfo: (value) => dispatch(getTransfersInfo(value)),
        _confirmTransfer: (value) => dispatch(confirmTransfer(value)),
    };
};

const TransfersItemScreen = ({
                                 navigation,
                                 route,
                                 _getTransfersInfo,
                                 _confirmTransfer,
                                 curOrderInfo,
                             }) => {
    const {width, height} = useWindowDimensions();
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
    const [items, setItems] = useState([]);
    const [openAdditionalInfo, setOpenAdditionalInfo] = useState(false);
    const [check, setCheck] = useState(false);
    const [inputValue, setInputValue] = useState('');
    const [itemsData, setItemsData] = useState([]);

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
                if (_curOrderInfo.items?.transfer.length > 0) {
                    const tmpItems = _curOrderInfo.items?.transfer.map(item => ({
                        ...item,
                        isChecked: false,
                    }));
                    setItemsData([...tmpItems]);
                }
            }
        }
        return () => {
            isMountedRef.current = false;
        };
    }, [curOrderInfo]);

    const handleCheckboxChange = (index) => {
        const newItemsData = [...itemsData];
        newItemsData[index].isChecked = !newItemsData[index].isChecked;
        setItemsData(newItemsData);
    };

    const handleAmountChange = (index, newAmount) => {
        const newItemsData = [...itemsData];
        newItemsData[index].amount = newAmount;
        setItemsData(newItemsData);
    };

    const isAllChecked = itemsData.every(item => item?.isChecked);

    const getInfo = (order) => {
        const formData = new FormData();
        formData.append('id', order.id);
        _getTransfersInfo(formData);
    };

    const confirmOrder = () => {
        setLoadingVisible(true);
        const formattedItems = itemsData.map(item => ({
            type: 'transfer',
            reservation_id: item.reservation_id,
            amount: item.amount,
        }));

        const formData = new FormData();
        formData.append('id', order.id);
        formData.append('rest', '0');
        formData.append('items', JSON.stringify(formattedItems));

        _confirmTransfer(formData);
    };

    return (
        <KeyboardAvoidingComponent>
            <EventProvider>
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
                        <View>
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
                                        <Text>{moment(order.created_at).format('DD MMM YYYY')}</Text>
                                    </View>
                                    <View style={{
                                        flexDirection: 'row',
                                        paddingVertical: 6,
                                        justifyContent: 'space-between',
                                        width: '100%'
                                    }}>
                                        <View style={{flexDirection: 'row', paddingVertical: 6}}>
                                            <Image
                                                style={{width: 20, height: 20, resizeMode: 'contain', marginRight: 10}}
                                                source={require('../../assets/images/clothes/transfers.png')}
                                            />
                                            <Text
                                                style={styles.noteText}>{`${t('clothes.transfers')}: ${order?.items?.transfer.length}`}</Text>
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
                                                style={{...styles.noteText, fontWeight: '600'}}>{t('clothes.additionalInformation')}</Text>
                                            <View style={{flexDirection: 'row', paddingVertical: 6}}>
                                                <Image
                                                    style={{
                                                        width: 20,
                                                        height: 20,
                                                        resizeMode: 'contain',
                                                        marginRight: 10
                                                    }}
                                                    source={require('../../assets/images/clothes/Company.png')}
                                                />
                                                <Text style={styles.noteText}>{order.customer.name}</Text>
                                            </View>
                                            {order.note !== null && order.note !== '' && (
                                                <>
                                                    <Text style={{
                                                        ...styles.subTitle,
                                                        paddingTop: 12,
                                                        paddingBottom: 8
                                                    }}>{t('driver.note')}</Text>
                                                    <View style={styles.noteWrapper}>
                                                        <Text style={styles.noteText}>{order.note}</Text>
                                                    </View>
                                                </>
                                            )}
                                            {order.customer_message && (
                                                <>
                                                    <Text style={{
                                                        ...styles.subTitle,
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
                                    <Text style={styles.title}>{t('clothes.transfers')}</Text>
                                    {itemsData.length > 0 && itemsData.map((item, index) => (
                                        <View key={item.reservation_id} style={styles.item}>
                                            <Text style={styles.title}>{`${t('clothes.size')}: ${item.name}`}</Text>
                                            {order.status !== 13 ? (
                                                <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                                                    <CheckboxField
                                                        style={styles.checkbox}
                                                        wrapperStyle={[styles.checkboxWrapper]}
                                                        labelStyle={{fontSize: 16}}
                                                        value={item.isChecked}
                                                        onChange={() => handleCheckboxChange(index)}
                                                        label={order.status === 11 ? t('clothes.ordered') : t('clothes.delivered')}
                                                    />
                                                    <View style={{flexDirection: 'row', alignItems: 'center'}}>
                                                        <Text style={styles.noteText}>{t('clothes.quantity')}:</Text>
                                                        <TextInput
                                                            style={{...textInputStyles.input, marginLeft: 16}}
                                                            keyboardType='numeric'
                                                            value={String(item.amount)}
                                                            onChangeText={(newAmount) => handleAmountChange(index, newAmount)}
                                                        />
                                                    </View>
                                                </View>
                                            ) : (
                                                <View style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                                                    <View style={{
                                                        flexDirection: 'row',
                                                        paddingVertical: 6,
                                                        alignItems: 'center'
                                                    }}>
                                                        <Image
                                                            style={{
                                                                width: 20,
                                                                height: 20,
                                                                resizeMode: 'contain',
                                                                marginRight: 10
                                                            }}
                                                            source={require('../../assets/images/clothes/transfersOrderedTab.png')}
                                                        />
                                                        <Text
                                                            style={{color: '#4A6671'}}>{`${t('clothes.ordered')}: ${item?.meta?.ordered || 0}`}</Text>
                                                    </View>
                                                    <View style={{
                                                        flexDirection: 'row',
                                                        paddingVertical: 6,
                                                        alignItems: 'center'
                                                    }}>
                                                        <Image
                                                            style={{
                                                                width: 20,
                                                                height: 20,
                                                                resizeMode: 'contain',
                                                                marginRight: 10
                                                            }}
                                                            source={require('../../assets/images/clothes/transfersDeliveredTab.png')}
                                                        />
                                                        <Text
                                                            style={{color: '#4A6671'}}>{t('clothes.delivered')}: {item?.meta?.delivered || 0}</Text>
                                                    </View>
                                                </View>
                                            )}
                                        </View>
                                    ))}
                                </View>
                            </ScrollView>

                            {order.status !== 13 && (
                                <View style={{
                                    marginHorizontal: 20,
                                    paddingBottom: 80,
                                    height: '14%',
                                    justifyContent: 'flex-end'
                                }}>
                                    <TouchableOpacity
                                        disabled={!isAllChecked}
                                        style={[
                                            isAllChecked ? styles.button : styles.buttonDisabled,
                                            {minHeight: 40},
                                        ]}
                                        onPress={() => {
                                            confirmOrder();
                                        }}
                                    >
                                        <Text style={[
                                            isAllChecked ? styles.buttonTitle : styles.buttonDisabledTitle
                                        ]}>
                                            {order.status === 11 ? t('clothes.purchaseOrderCreated') : t('clothes.purchaseOrderDelivered')}
                                        </Text>
                                    </TouchableOpacity>
                                </View>
                            )}
                        </View>
                    )}
                </SafeAreaView>
            </EventProvider>
        </KeyboardAvoidingComponent>
    );
};

TransfersItemScreen.propTypes = {
    navigation: PropTypes.object.isRequired,
    route: PropTypes.object.isRequired,
    _getTransfersInfo: PropTypes.func,
    _confirmTransfer: PropTypes.func,
    curOrderInfo: PropTypes.object,
};

export default connect(mapStateToProps, mapDispatchToProps)(TransfersItemScreen);
