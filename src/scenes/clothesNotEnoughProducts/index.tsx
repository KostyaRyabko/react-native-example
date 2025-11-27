import React, {useEffect, useRef, useState} from 'react';
import {connect} from 'react-redux';
import PropTypes from 'prop-types';
import {
    Image,
    SafeAreaView,
    ScrollView,
    Text,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
} from 'react-native';
import moment from 'moment';
import 'moment/locale/sv';
import {EventProvider} from 'react-native-outside-press';

import LocalizationContext from '../../context/LocalizationContext';
import {orderStyle} from './style';

import {getTransfersInfo, moveClothOrderToReady, returnToPicking, confirmToPicking} from '../../actions/clothes';

import KeyboardAvoidingComponent from '../../components/KeyboardAvoidingComponent';
import * as Linking from "expo-linking";
import {setLoadingVisible} from "../../actions/common";
import ReceiversModal from "../clothesEdit/modals/receivers";
import {FontAwesome} from "@expo/vector-icons";
import CheckboxField from "../../components/CheckboxFieldNew";
import {totalInReceivers} from "../../utils";
import {Menu} from "react-native-material-menu";
import {primary, warning} from "../../styles/colors";

const mapStateToProps = (state) => {
    return {
        curOrderInfo: state.clothes.curOrderInfo,
        shelfsList: state.clothes.shelfsList,
    };
};

const mapDispatchToProps = (dispatch) => {
    return {
        _getTransfersInfo: (value) => dispatch(getTransfersInfo(value)),
        _confirmTransfer: (value) => dispatch(moveClothOrderToReady(value)),
        _returnToPickingTab: (value) => dispatch(returnToPicking(value)),
        _confirmToPicking: (value) => dispatch(confirmToPicking(value)),
    };
};

const ClothesNotEnoughProductsScreen = ({
                                            navigation,
                                            route,
                                            _getTransfersInfo,
                                            curOrderInfo,
                                            _confirmToPicking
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
    const [openTransfers, setOpenTransfers] = useState(false);
    const [itemsData, setItemsData] = useState([]);
    const [itemsTransfers, setItemsTransfers] = useState([]);
    const [openItems, setOpenItems] = useState({});
    const [visible, setVisible] = useState(false);
    const [modalReceivers, setModalReceivers] = useState({
        id: '',
        open: false,
        modalName: '',
        modalCompany: '',
        receivers: [],
        type: 'list',
        perPackage: 1
    });
    const [isRest, setIsRest] = useState(false);

    useEffect(() => {
        isMountedRef.current = true;
        if (isMountedRef.current) {
            if (route.params && route.params.order) {
                getInfo(route.params.order);
            }
        }
        return () => {
            setOrder({
                id: null,
                date: null,
                object: null,
                customer: null,
                note: null,
                items: null,
                positions: null,
            });
            setItemsData([]);
            setItemsTransfers([]);
            isMountedRef.current = false;
        };
    }, [route]);

    useEffect(() => {
        isMountedRef.current = true;
        if (isMountedRef.current) {
            let _curOrderInfo = {...curOrderInfo};

            if (_curOrderInfo) {
                setOrder({..._curOrderInfo});
                if (_curOrderInfo.items?.clothes.length > 0) {
                    const tmpItems = _curOrderInfo.items?.clothes.map(item => ({
                        ...item,
                        isChecked: false,
                    }));
                    setItemsData([...tmpItems]);
                }
                let tmpItems = [];
                if (_curOrderInfo.items?.transfer.length > 0) {
                    tmpItems = _curOrderInfo.items?.transfer.map(item => ({
                        ...item,
                        isChecked: false,
                    }));
                }
                setItemsTransfers([...tmpItems]);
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

    const confirmOrder = () => {
        setLoadingVisible(true);
        let formattedItems = [];
        Object.values(order?.clothAggregated).map((items) => {
            items.receivers.map((item) => {
               formattedItems.push({
                   type: 'clothes',
                   reservation_id: item.reservation,
                   amount: item.amount,
                   diff: (item?.ordered - item.amount) || 0,
               });
            });
        });
        if (itemsTransfers.length > 0) {
            const tmpTransfers = itemsTransfers.map(item => ({
                type: 'transfers',
                reservation_id: item.reservation_id,
                amount: item.amount,
                diff: (item?.meta?.ordered - item.amount) || 0,
            }));
            formattedItems = [...formattedItems, ...tmpTransfers];
        }

        const formData = new FormData();
        formData.append('id', order.id);
        formData.append('rest', isRest ? '1' : '0');
        formData.append('items', JSON.stringify(formattedItems));

        _confirmToPicking(formData);
    };

    const toggleItem = (id) => {
        setOpenItems(prevState => ({
            ...prevState,
            [id]: !prevState[id]
        }));
    };

    const parseTransfers = (stringObject) => {
        try {
            const parsedObject = JSON.parse(stringObject);
            if (Object.keys(parsedObject).length === 0) {
                return [];
            } else {
                return Object.values(parsedObject);
            }
        } catch (error) {
            return []
        }
    }

    const uniqueItems = itemsData.reduce((unique, item) => {
        if (!unique.some(obj => obj.id === item.id)) {
            unique.push(item);
        }
        return unique;
    }, []);

    const saveChangesReceives = (newReceivers) => {
        if (modalReceivers.id) {
            const totalAmountInReceiversBefore = order?.clothAggregated?.[modalReceivers.id].receivers.reduce((total, receiver) => total + receiver.amount, 0);
            const totalAmountInReceivers = newReceivers.reduce((total, receiver) => total + receiver.amount, 0);

            let updatedClothAggregated = {};
            if (order?.clothAggregated?.[modalReceivers.id]) {
                updatedClothAggregated = {
                    ...order.clothAggregated,
                    [modalReceivers.id]: {
                        ...order.clothAggregated[modalReceivers.id],
                        receivers: newReceivers
                    }
                };
                Object.values(updatedClothAggregated?.[modalReceivers.id].transfers).map(item => item.amount = totalAmountInReceivers);
            }

            let updatedClothes = order?.items?.clothes || [];
            let updatedTransfers = order?.items?.transfer || [];
            if (order?.items?.clothes) {
                updatedClothes = order.items.clothes.map(item => {
                    if (item.id === modalReceivers.id) {
                        const diffRequired = Math.max(totalAmountInReceivers - item.whAmount, 0);
                        return {...item, amount: totalAmountInReceivers, diffRequired};
                    }
                    return item;
                });
            }
            if (order?.items?.transfer) {
                const updatedTransfersId = Object.keys(order?.clothAggregated?.[modalReceivers.id]?.transfers || {});
                const diffTransferAmount = totalAmountInReceiversBefore - totalAmountInReceivers;

                updatedTransfers = order.items.transfer.map(item => {
                    if (updatedTransfersId.includes(String(item.id))) {
                        let updatedAmount = item.amount + (-diffTransferAmount);
                        updatedAmount = Math.max(updatedAmount, 0);

                        return {...item, amount: updatedAmount};
                    }
                    return item;
                });
            }


            const updatedOrder = {
                ...order,
                clothAggregated: updatedClothAggregated,
                items: {
                    ...order.items,
                    clothes: updatedClothes,
                    transfer: updatedTransfers
                }
            };

            setOrder(updatedOrder);
            setItemsTransfers(updatedTransfers);
        }

        setModalReceivers({
            id: '',
            open: false,
            modalCompany: '',
            modalName: '',
            receivers: [],
            type: 'list',
            perPackage: 1
        });
    };

    const isAllItemsTransfersValid = itemsTransfers.every(item => item.onStock >= item.amount);

    const isAllUniqueItemsValid = uniqueItems.every(item => item?.whAmount >= totalInReceivers(order?.clothAggregated[item.id].receivers));

    const isAllChecked = isAllItemsTransfersValid && isAllUniqueItemsValid;

    const toggleMenu = () => setVisible(!visible);

    const getColor = (itemsTransfers) => {
        let hasRed = false;
        let hasYellow = false;

        for (let item of itemsTransfers) {
            if (item.onStock < item.amount) {
                if (item.onStock > 0) hasYellow = true;
                else hasRed = true;
            }
        }

        if (hasRed) return '#DD3D3B';
        if (hasYellow) return '#EFBE29';
        return '#649E31';
    }


    const getNote = (id) => JSON.parse(order?.metaList?.orderItemsNotes)?.find((item) => item.id.toString() === id.toString());

    return (
        <EventProvider>
            <KeyboardAvoidingComponent>
                <>
                    <ReceiversModal
                        t={t} open={modalReceivers.open}
                        modalName={modalReceivers.modalName}
                        type={modalReceivers.type}
                        receivers={modalReceivers.receivers}
                        perPackage={modalReceivers.perPackage}
                        setOpen={(items) => {
                            if (items.length > 0) {
                                saveChangesReceives(items);
                            } else {
                                setModalReceivers({
                                    id: '',
                                    open: false,
                                    modalCompany: order.customer.name,
                                    modalName: '',
                                    receivers: [],
                                    type: 'list',
                                    perPackage: 1
                                });
                            }
                        }}/>
                    <SafeAreaView style={styles.container}>
                        <View style={styles.headerNav}>
                            <TouchableOpacity
                                style={styles.headerBtn}
                                onPress={() => {
                                    navigation.goBack();
                                }}
                            >
                                <Image source={require('../../assets/images/clothes/arrow_back.png')}
                                       style={{width: 24, height: 24}}/>
                            </TouchableOpacity>

                            <View style={{flexDirection: 'row'}}>
                                <TouchableOpacity
                                    style={[styles.headerBtn, {marginRight: 10, paddingHorizontal: 5}]}
                                    onPress={toggleMenu}
                                >
                                    <Image source={require('../../assets/images/clothes/edit.png')}
                                           style={{width: 24, height: 24}}/>
                                    <Menu
                                        visible={visible}
                                        onRequestClose={toggleMenu}
                                        style={{width: '60%'}}
                                    >
                                        <TouchableWithoutFeedback onPress={() => {
                                            navigation.navigate('ClothesEditScreen', {
                                                order: order,
                                            });
                                            toggleMenu();
                                        }}>
                                            <View style={styles.menuItem}>
                                                <Image
                                                    source={require('../../assets/images/clothes/boxOutline.png')}
                                                    style={styles.menuIcon}/>
                                                <Text
                                                    style={styles.menuItemText}>{t('clothes.editOrderItems')}</Text>
                                            </View>
                                        </TouchableWithoutFeedback>
                                        <TouchableWithoutFeedback onPress={() => {
                                            navigation.navigate('EditOrderScreen', {
                                                mode: 'edit',
                                                order,
                                            });
                                            toggleMenu();
                                        }}>
                                            <View style={styles.menuItem}>
                                                <Image
                                                    source={require('../../assets/images/clothes/deliveryOutline.png')}
                                                    style={styles.menuIcon}/>
                                                <Text
                                                    style={styles.menuItemText}>{t('clothes.editDeliveryInfo')}</Text>
                                            </View>
                                        </TouchableWithoutFeedback>
                                    </Menu>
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
                        </View>

                        {order && order.id !== null && order.object && (
                            <View style={{flex: 1}}>
                                <ScrollView style={styles.list} contentContainerStyle={{flexGrow: 1}} bounces={false}>
                                    <View style={{flex: 1}}>
                                        <View style={styles.headerInfoBar}>
                                            <View style={styles.headerBar}>
                                                <Text style={styles.headerTitle}>
                                                    {t('order.title')} #{order.fake_id || order.id}
                                                </Text>
                                                {((order.note !== null && order.note !== '') || (order.customer_message)) && (
                                                    <Image
                                                        style={{
                                                            width: 36,
                                                            height: 36,
                                                            resizeMode: 'contain',
                                                            marginRight: 10
                                                        }}
                                                        source={require('../../assets/images/clothes/newMessage.png')}
                                                    />
                                                )}
                                            </View>

                                            <View style={styles.headerInfo}>
                                                <View style={{...styles.objectData, width: '100%'}}>
                                                    <View style={{flexDirection: 'row', paddingVertical: 6}}>
                                                        <Image
                                                            style={{
                                                                width: 20,
                                                                height: 20,
                                                                resizeMode: 'contain',
                                                                marginRight: 10
                                                            }}
                                                            source={require('../../assets/images/clothes/date.png')}
                                                        />
                                                        <Text
                                                            style={styles.noteText}>{moment(order.created_at).format('DD MMM YYYY')}</Text>
                                                    </View>
                                                    <View style={{flexDirection: 'row', paddingVertical: 6}}>
                                                        <Image
                                                            style={{
                                                                width: 20,
                                                                height: 20,
                                                                resizeMode: 'contain',
                                                                marginRight: 10
                                                            }}
                                                            source={require('../../assets/images/clothes/transfers.png')}
                                                        />
                                                        <Text style={styles.noteText}>
                                                            {`${t('clothes.products')}: ${uniqueItems.length + itemsTransfers.length} `}
                                                            {order?.not_enough_items > 0 && (
                                                                <Text style={{...styles.noteText, color: '#DD3D3B'}}>
                                                                    {`(${t('clothes.missing')} ${order.not_enough_items})`}
                                                                </Text>
                                                            )}
                                                        </Text>
                                                    </View>
                                                    <View style={{
                                                        flexDirection: 'row',
                                                        paddingVertical: 6,
                                                        justifyContent: 'space-between',
                                                        width: '100%'
                                                    }}>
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
                                                                <Text
                                                                    style={styles.noteText}>{`${order.contact_name} - `}</Text>
                                                                <TouchableOpacity
                                                                    onPress={() => {
                                                                        const phoneNumber = order.contact_phone.replace(/[\s-]/g, '');
                                                                        Linking.openURL(`tel:${phoneNumber}`);
                                                                    }}
                                                                >
                                                                    <Text
                                                                        style={{
                                                                            ...styles.noteText,
                                                                            textDecorationLine: 'underline'
                                                                        }}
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
                                                                <Text
                                                                    style={styles.noteText}>{order.customer.name}</Text>
                                                            </View>
                                                            {order.secondary_phone && order.secondary_name && (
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
                                                                        <Text
                                                                            style={styles.noteText}>{`${order.secondary_name} - `}</Text>
                                                                        <TouchableOpacity
                                                                            onPress={() => {
                                                                                const phoneNumber = order.secondary_phone.replace(/[\s-]/g, '');
                                                                                Linking.openURL(`tel:${phoneNumber}`);
                                                                            }}
                                                                        >
                                                                            <Text
                                                                                style={{
                                                                                    ...styles.noteText,
                                                                                    textDecorationLine: 'underline'
                                                                                }}
                                                                            >
                                                                                {order.secondary_phone}
                                                                            </Text>
                                                                        </TouchableOpacity>
                                                                    </View>
                                                                </View>
                                                            )}
                                                            {order.note !== null && order.note !== '' && (
                                                                <>
                                                                    <Text style={{
                                                                        ...styles.subTitleNote,
                                                                        paddingTop: 12,
                                                                        paddingBottom: 8,
                                                                    }}>{t('driver.note')}</Text>
                                                                    <View style={styles.noteWrapper}>
                                                                        <Text
                                                                            style={styles.noteText}>{order.note}</Text>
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
                                                                        <Text
                                                                            style={styles.noteText}>{order?.customer_message}</Text>
                                                                    </View>
                                                                </>
                                                            )}
                                                        </View>
                                                    )}
                                                </View>
                                            </View>
                                        </View>

                                        <View
                                            style={{
                                                ...styles.content,
                                                paddingTop: 12,
                                                flex: 1,
                                                justifyContent: 'space-between'
                                            }}>
                                            <View>
                                                <Text style={styles.title}>{t('clothes.cloth')}
                                                </Text>
                                                {itemsData.length > 0 && uniqueItems.map((item, index) => (
                                                    <>
                                                        <View key={item.reservation_id} style={styles.item}>
                                                            <View
                                                                style={{
                                                                    flexDirection: 'row',
                                                                    justifyContent: 'space-between',
                                                                    alignItems: 'center'
                                                                }}>
                                                                <View style={{flexDirection: 'row', maxWidth: '80%'}}>
                                                                    <Image
                                                                        source={require('../../assets/images/clothes/t-shirt.png')}
                                                                        style={{
                                                                            width: 24,
                                                                            height: 24,
                                                                            resizeMode: 'contain',
                                                                            marginRight: 6
                                                                        }}
                                                                    />
                                                                    <Text style={styles.title}>{item.name}</Text>
                                                                </View>
                                                                <FontAwesome name="circle" size={10}
                                                                             color={item?.whAmount >= totalInReceivers(order?.clothAggregated[item.id].receivers) ? '#649E31' : (item?.whAmount <= totalInReceivers(order?.clothAggregated[item.id].receivers) && item?.whAmount > 0) ? '#EFBE29' : '#DD3D3B'}/>
                                                            </View>
                                                            <Text style={{...styles.noteText, marginLeft: 30}}>
                                                                {item?.shelf && (
                                                                    <>
                                                                        {`${t('clothes.shelf')}: `}
                                                                        <Text
                                                                            style={{
                                                                                ...styles.noteText,
                                                                                fontWeight: '700'
                                                                            }}>{item.shelf?.name}</Text>
                                                                    </>
                                                                )}
                                                            </Text>
                                                            <View style={{flexDirection: 'row', marginLeft: 30}}>
                                                                <Text
                                                                    style={{
                                                                        ...styles.noteText,
                                                                        marginTop: 12,
                                                                        marginRight: 15,
                                                                        marginBottom: 8
                                                                    }}
                                                                >
                                                                    {`${t('clothes.quantity')}: `}
                                                                    <Text
                                                                        style={{...styles.noteText, fontWeight: '700'}}>
                                                                        {totalInReceivers(order?.clothAggregated[item.id].receivers) || '0'}
                                                                    </Text>
                                                                </Text>
                                                                <Text
                                                                    style={{
                                                                        ...styles.noteText,
                                                                        marginTop: 12,
                                                                        marginBottom: 8,
                                                                    }}
                                                                >
                                                                    {`${t('clothes.inWarehouse')}: `}
                                                                    <Text style={{
                                                                        color: (totalInReceivers(order?.clothAggregated[item.id].receivers) - item?.whAmount) > 0 ? warning : primary,
                                                                        fontWeight: '700'
                                                                    }}>
                                                                        {item?.whAmount || '0'}
                                                                    </Text>
                                                                </Text>
                                                            </View>
                                                            {(totalInReceivers(order?.clothAggregated[item.id].receivers) - item?.whAmount) > 0 ? (
                                                                <TouchableOpacity
                                                                    style={{marginLeft: 30}}
                                                                    onPress={() => {
                                                                        setModalReceivers({
                                                                            id: item.id,
                                                                            open: true,
                                                                            modalCompany: item.name,
                                                                            modalName: item.name,
                                                                            receivers: order?.clothAggregated[item.id].receivers,
                                                                            type: 'list',
                                                                            perPackage: order?.clothAggregated[item.id]?.cloth?.quantity_per_package || 1
                                                                        });
                                                                    }}
                                                                    disabled={order?.clothAggregated[item.id].receivers.length <= 0}
                                                                >
                                                                    <View
                                                                        style={{
                                                                            ...styles.buttonPreviewMini,
                                                                            maxWidth: '100%',
                                                                            marginVertical: 16
                                                                        }}>
                                                                        <Image
                                                                            source={require('../../assets/images/clothes/warning.png')}
                                                                            style={{
                                                                                width: 18,
                                                                                height: 18,
                                                                                resizeMode: 'contain',
                                                                                marginRight: 10
                                                                            }}/>
                                                                        <Text
                                                                            style={{
                                                                                ...styles.buttonPreviewText,
                                                                                color: '#DD3D3B'
                                                                            }}>{`${t('clothes.needToEditReceivers')}: ${totalInReceivers(order?.clothAggregated[item.id].receivers) - item?.whAmount}`}</Text>
                                                                    </View>
                                                                </TouchableOpacity>
                                                            ) : (
                                                                <TouchableOpacity
                                                                    style={{marginLeft: 30}}
                                                                    onPress={() => {
                                                                        setModalReceivers({
                                                                            id: item.id,
                                                                            open: true,
                                                                            modalCompany: item.name,
                                                                            modalName: item.name,
                                                                            receivers: order?.clothAggregated[item.id].receivers,
                                                                            type: 'list',
                                                                            perPackage: order?.clothAggregated[item.id]?.cloth?.quantity_per_package || 1
                                                                        });
                                                                    }}
                                                                    disabled={order?.clothAggregated[item.id].receivers.length <= 0}
                                                                >
                                                                    <View
                                                                        style={{
                                                                            ...styles.buttonPreviewMini,
                                                                            marginVertical: 16
                                                                        }}>
                                                                        <Image
                                                                            source={require('../../assets/images/clothes/people.png')}
                                                                            style={{
                                                                                width: 18,
                                                                                height: 18,
                                                                                resizeMode: 'contain',
                                                                                marginRight: 10
                                                                            }}/>
                                                                        <Text
                                                                            style={styles.buttonPreviewText}>{`${t('clothes.receivers')}: ${totalInReceivers(order?.clothAggregated[item.id].receivers)}`}</Text>
                                                                    </View>
                                                                </TouchableOpacity>
                                                            )}

                                                            {order?.metaList?.orderItemsNotes?.length > 0 && getNote(item.id)?.note && (
                                                                <>
                                                                    <Text style={{
                                                                        ...styles.subTitleNote,
                                                                        paddingTop: 12,
                                                                        paddingBottom: 8
                                                                    }}>{t('seller.note')}</Text>
                                                                    <View
                                                                        style={{
                                                                            ...styles.noteWrapper,
                                                                            marginBottom: 16
                                                                        }}>
                                                                        <Text
                                                                            style={styles.noteText}>{getNote(item.id)?.note || ''}</Text>
                                                                    </View>
                                                                </>
                                                            )}

                                                            {parseTransfers(item?.meta?.itemAssignedTransfers).length > 0 && !order.clothAggregated[item.id].isDeleted && (
                                                                <TouchableWithoutFeedback
                                                                    onPress={() => toggleItem(item.reservation_id)}>
                                                                    <View
                                                                        style={{
                                                                            flexDirection: 'row',
                                                                            padding: 16,
                                                                            paddingBottom: 0,
                                                                            alignItems: 'center',
                                                                            justifyContent: 'space-between',
                                                                            borderTopWidth: 0.5,
                                                                            borderColor: '#D2DEEF',
                                                                            marginHorizontal: -16
                                                                        }}>
                                                                        <View
                                                                            style={{
                                                                                flexDirection: 'row',
                                                                                alignItems: 'center'
                                                                            }}>
                                                                            <Image
                                                                                style={{
                                                                                    width: 20,
                                                                                    height: 20,
                                                                                    resizeMode: 'contain',
                                                                                    marginRight: 10
                                                                                }}
                                                                                source={require('../../assets/images/clothes/transfers.png')}
                                                                            />
                                                                            <Text
                                                                                style={styles.noteText}>{`${t('clothes.connectedTransfers')}`}</Text>
                                                                        </View>
                                                                        <Image
                                                                            style={{
                                                                                width: 20,
                                                                                height: 20,
                                                                                resizeMode: 'contain',
                                                                                marginRight: 10,
                                                                                transform: [{rotate: openItems[item.reservation_id] ? '180deg' : '0deg'}]
                                                                            }}
                                                                            source={require('../../assets/images/clothes/arrowDown.png')}
                                                                        />
                                                                    </View>
                                                                </TouchableWithoutFeedback>
                                                            )}

                                                            {openItems[item.reservation_id] && (
                                                                <View>
                                                                    {parseTransfers(item?.meta?.itemAssignedTransfers).length > 0 && parseTransfers(item.meta.itemAssignedTransfers).map((transferItem, index) => (
                                                                        <View
                                                                            key={index}
                                                                            style={{
                                                                                paddingVertical: 8,
                                                                                borderTopWidth: 0.5,
                                                                                borderBottomWidth: 0.5,
                                                                                borderColor: '#D2DEEF',
                                                                                marginHorizontal: -16,
                                                                                paddingHorizontal: 16
                                                                            }}>
                                                                            <View style={{
                                                                                flexDirection: 'row',
                                                                                justifyContent: 'space-between',
                                                                                alignItems: 'center'
                                                                            }}>
                                                                                <Text
                                                                                    style={styles.title}>{transferItem.name}</Text>
                                                                                <FontAwesome style={{paddingBottom: 12}}
                                                                                             name="circle"
                                                                                             size={10}
                                                                                             color={order?.clothAggregated[item.id].transfers[transferItem.tid]?.lagerAmount >= order?.clothAggregated[item.id].transfers[transferItem.tid]?.amount ?
                                                                                                 '#649E31' :
                                                                                                 (order?.clothAggregated[item.id].transfers[transferItem.tid]?.lagerAmount <= order?.clothAggregated[item.id].transfers[transferItem.tid]?.amount && order?.clothAggregated[item.id].transfers[transferItem.tid]?.lagerAmount > 0)
                                                                                                     ? '#EFBE29'
                                                                                                     : '#DD3D3B'}
                                                                                />
                                                                            </View>
                                                                            <Text
                                                                                style={{
                                                                                    ...styles.noteText,
                                                                                    marginTop: 8
                                                                                }}
                                                                            >
                                                                                {`${t('clothes.position')}: ${transferItem?.position || ''}`}
                                                                            </Text>
                                                                            <View
                                                                                style={{
                                                                                    flexDirection: 'row',
                                                                                    justifyContent: 'space-between',
                                                                                    marginVertical: 8
                                                                                }}>
                                                                                <Text style={styles.noteText}>
                                                                                    <>
                                                                                        {`${t('clothes.quantity')}: `}
                                                                                        <Text
                                                                                            style={{
                                                                                                ...styles.noteText,
                                                                                                fontWeight: '700'
                                                                                            }}>{order?.clothAggregated[item.id].transfers[transferItem.tid]?.amount || '0'}</Text>
                                                                                    </>
                                                                                </Text>
                                                                                <Text style={styles.noteText}>
                                                                                    {`${t('clothes.inWarehouse')}: `}
                                                                                    <Text
                                                                                        style={{
                                                                                            ...styles.noteText,
                                                                                            fontWeight: '700',
                                                                                            color: order?.clothAggregated[item.id].transfers[transferItem.tid]?.lagerAmount < order?.clothAggregated[item.id].transfers[transferItem.tid]?.amount ? warning : primary,
                                                                                        }}>{order?.clothAggregated[item.id].transfers[transferItem.tid]?.lagerAmount || '0'}</Text>
                                                                                </Text>
                                                                            </View>
                                                                        </View>
                                                                    ))}
                                                                </View>
                                                            )}
                                                        </View>
                                                    </>
                                                ))}

                                                {itemsTransfers.length > 0 && (
                                                    <View>
                                                        <TouchableWithoutFeedback
                                                            onPress={() => setOpenTransfers(!openTransfers)}>
                                                            <View
                                                                style={{
                                                                    backgroundColor: 'white',
                                                                    flexDirection: 'row',
                                                                    padding: 16,
                                                                    alignItems: 'center',
                                                                    justifyContent: 'space-between',
                                                                    marginBottom: 10,
                                                                    borderRadius: 8,
                                                                }}>
                                                                <View
                                                                    style={{
                                                                        flexDirection: 'row',
                                                                        alignItems: 'center'
                                                                    }}>
                                                                    <Image
                                                                        style={{
                                                                            width: 20,
                                                                            height: 20,
                                                                            resizeMode: 'contain',
                                                                            marginRight: 10
                                                                        }}
                                                                        source={require('../../assets/images/clothes/transfers.png')}
                                                                    />
                                                                    <Text
                                                                        style={styles.noteText}>{`${t('clothes.transfers')}`}</Text>
                                                                </View>
                                                                <View style={{
                                                                    flexDirection: 'row',
                                                                    alignItems: 'center'
                                                                }}>
                                                                    <FontAwesome style={{paddingRight: 12}}
                                                                                 name="circle"
                                                                                 size={10}
                                                                                 color={getColor(itemsTransfers)}
                                                                    />

                                                                    <Image
                                                                        style={{
                                                                            width: 20,
                                                                            height: 20,
                                                                            resizeMode: 'contain',
                                                                            marginRight: 10,
                                                                            transform: [{rotate: openTransfers ? '180deg' : '0deg'}]
                                                                        }}
                                                                        source={require('../../assets/images/clothes/arrowDown.png')}
                                                                    />
                                                                </View>
                                                            </View>
                                                        </TouchableWithoutFeedback>
                                                        {openTransfers && itemsTransfers.map((item, index) => (
                                                            <View key={item.reservation_id} style={styles.item}>
                                                                <View
                                                                    style={{
                                                                        flexDirection: 'row',
                                                                        justifyContent: 'space-between',
                                                                        alignItems: 'center'
                                                                    }}>
                                                                    <Text
                                                                        style={styles.title}>{`${t('clothes.size')}: ${item.name}`}</Text>
                                                                    <FontAwesome style={{paddingBottom: 12}}
                                                                                 name="circle"
                                                                                 size={10}
                                                                                 color={item.onStock >= item.amount ? '#649E31' : (item.onStock <= item.amount && item.onStock > 0) ? '#EFBE29' : '#DD3D3B'}/>
                                                                </View>
                                                                <Text style={styles.noteText}>
                                                                    {item.shelfName && (
                                                                        <>
                                                                            {`${t('clothes.shelf')}: `}
                                                                            <Text
                                                                                style={{
                                                                                    ...styles.noteText,
                                                                                    fontWeight: '700'
                                                                                }}>{item.shelfName}</Text>
                                                                        </>
                                                                    )}
                                                                </Text>
                                                                <View
                                                                    style={{
                                                                        flexDirection: 'row',
                                                                        justifyContent: 'space-between',
                                                                        marginVertical: 8
                                                                    }}>
                                                                    <Text style={styles.noteText}>
                                                                        {`${t('clothes.quantity')}: `}
                                                                        <Text
                                                                            style={{
                                                                                ...styles.noteText,
                                                                                fontWeight: '700'
                                                                            }}>{item.amount || '0'}</Text>
                                                                    </Text>
                                                                    <Text style={styles.noteText}>
                                                                        {`${t('clothes.inWarehouse')}: `}
                                                                        <Text
                                                                            style={{
                                                                                ...styles.noteText,
                                                                                fontWeight: '700'
                                                                            }}>{item.onStock || '0'}</Text>
                                                                    </Text>
                                                                </View>
                                                            </View>
                                                        ))}
                                                    </View>
                                                )}

                                            </View>
                                            <View style={{
                                                paddingVertical: 16,
                                                paddingTop: 0,
                                                backgroundColor: 'white',
                                                marginHorizontal: -20,
                                                paddingHorizontal: 20,
                                                height: '28%'
                                            }}>
                                                <View>
                                                    {order.restorder === 0 && (
                                                        <CheckboxField
                                                            style={styles.checkbox}
                                                            wrapperStyle={styles.checkboxWrapper}
                                                            labelStyle={{fontSize: 16}}
                                                            value={isRest}
                                                            onChange={() => setIsRest(!isRest)}
                                                            label={t('clothes.createRestorder')}
                                                        />
                                                    )}
                                                    <TouchableOpacity
                                                        disabled={!isAllChecked}
                                                        style={[
                                                            isAllChecked ? styles.button : styles.buttonDisabled,
                                                        ]}
                                                        onPress={() => {
                                                            confirmOrder();
                                                        }}
                                                    >
                                                        <Text style={[
                                                            isAllChecked ? styles.buttonTitle : styles.buttonDisabledTitle
                                                        ]}>
                                                            {t('clothes.confirmedByCustomer')}
                                                        </Text>
                                                    </TouchableOpacity>
                                                </View>
                                            </View>
                                        </View>
                                    </View>
                                </ScrollView>
                            </View>
                        )}
                    </SafeAreaView>
                </>
            </KeyboardAvoidingComponent>
        </EventProvider>
    );
};

ClothesNotEnoughProductsScreen.propTypes = {
    navigation: PropTypes.object.isRequired,
    route: PropTypes.object.isRequired,
    _getTransfersInfo: PropTypes.func,
    _confirmTransfer: PropTypes.func,
    _returnToPickingTab: PropTypes.func,
    _getShelfsList: PropTypes.func,
    _confirmToPicking: PropTypes.func,
    curOrderInfo: PropTypes.object,
    shelfsList: PropTypes.array,
};

export default connect(mapStateToProps, mapDispatchToProps)(ClothesNotEnoughProductsScreen);
