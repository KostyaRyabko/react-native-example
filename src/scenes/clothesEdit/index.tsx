import React, {useEffect, useRef, useState} from 'react';
import {connect} from 'react-redux';
import PropTypes from 'prop-types';
import {
    Image,
    SafeAreaView,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    TouchableWithoutFeedback,
    View,
} from 'react-native';
import moment from 'moment';
import 'moment/locale/sv';
import {EventProvider} from 'react-native-outside-press';

import LocalizationContext from '../../context/LocalizationContext';
import {orderStyle} from './style';

import {getTransfersInfo, moveClothOrderToReady, returnToPicking, saveClothOrder} from '../../actions/clothes';

import KeyboardAvoidingComponent from '../../components/KeyboardAvoidingComponent';
import * as Linking from "expo-linking";
import {setLoadingVisible} from "../../actions/common";
import ReceiversModal from "./modals/receivers";
import ConfirmDelete from "./modals/confirmDelete";
import {FontAwesome} from "@expo/vector-icons";
import {totalInReceivers} from "../../utils";
import {primary, warning} from "../../styles/colors";
import ConfirmModal from "./modals/confirmSave";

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
        _saveClothOrder: (value) => dispatch(saveClothOrder(value)),
    };
};

const ClothesEditScreen = ({
                               navigation,
                               route,
                               _getTransfersInfo,
                               curOrderInfo,
                               _saveClothOrder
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
    const [backupOrder, setBackupOrder] = useState<any>({
        id: null,
        date: null,
        object: null,
        customer: null,
        note: null,
        items: null,
        positions: null,
    });
    const [openAdditionalInfo, setOpenAdditionalInfo] = useState(false);
    const [openModalConfirm, setOpenModalConfirm] = useState(false);
    const [openModalBack, setOpenModalBack] = useState(false);
    const [isChanges, setIsChanges] = useState(false);
    const [notes, setNotes] = useState([]);
    const [openItems, setOpenItems] = useState({});
    const [modalReceivers, setModalReceivers] = useState({
        id: '',
        open: false,
        modalName: '',
        modalCompany: '',
        receivers: [],
        type: 'list',
        perPackage: 1
    });
    const [modalDelete, setModalDelete] = useState({
        open: false,
        type: '',
        id: '',
        transferId: '',
        typeDelete: 'cloth'
    });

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
            let _curOrderInfo = {...curOrderInfo};

            if (_curOrderInfo) {
                if(_curOrderInfo?.items?.clothes) {
                    _curOrderInfo.items.clothes = _curOrderInfo?.items?.clothes.map((item) => {
                        return {...item, isEdit: false};
                    });
                }
                setOrder(_curOrderInfo);
                if(_curOrderInfo?.metaList?.orderItemsNotes?.length > 0) {
                    setNotes(JSON.parse(_curOrderInfo.metaList.orderItemsNotes));
                }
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

        const formData = new FormData();
        formData.append('id', order.id);

        const preparedData = {};

        Object.keys(order.clothAggregated).forEach(key => {
            const item = {...order.clothAggregated[key]};

            if (item.isDeleted) {
                item.receivers = item.receivers.map(receiver => ({
                    ...receiver,
                    amount: 0
                }));
            }

            if (item.transfers) {
                Object.keys(item.transfers).forEach(keyTransfer => {
                    if (item.transfers[keyTransfer].isDeleted) {
                        item.transfers[keyTransfer].amount = 0;
                        delete item.transfers[keyTransfer].isDeleted;
                    } else {
                        item.transfers[keyTransfer].amount = totalInReceivers(item.receivers);
                    }
                });
            }

            delete item.cloth;
            delete item.isDeleted;

            preparedData[key] = item;
        });

        formData.append('data', JSON.stringify(preparedData));
        formData.append('notes', JSON.stringify(notes));

        _saveClothOrder({data: formData, id: order.id});
        navigation.goBack();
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
                return Object.entries(parsedObject).map(([id, data]) => ({
                    id: id,
                    ...data
                }));
            }
        } catch (error) {
            return [];
        }
    }

    const saveChangesReceives = (newReceivers) => {
        if (modalReceivers.id) {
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
            }

            let updatedClothes = order?.items?.clothes || [];
            if (order?.items?.clothes) {
                updatedClothes = order.items.clothes.map(item => {
                    if (item.id === modalReceivers.id) {
                        const diffRequired = Math.max(totalAmountInReceivers - item.whAmount, 0);
                        return {...item, amount: totalAmountInReceivers, diffRequired, isEdit: true};
                    }
                    return item;
                });
            }

            const updatedOrder = {
                ...order,
                clothAggregated: updatedClothAggregated,
                items: {
                    ...order.items,
                    clothes: updatedClothes
                }
            };

            setOrder(updatedOrder);
            setIsChanges(true);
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

    const openDeleteModalClothes = (itemId) => {
        const nonDeletedCount = Object.values(order.clothAggregated).filter(item => !item.isDeleted).length;

        if (nonDeletedCount === 1 && !order.clothAggregated[itemId].isDeleted) {
            setModalDelete({
                open: true,
                type: 'last',
                id: itemId,
                transferId: '',
                typeDelete: 'cloth'
            });
        } else {
            setModalDelete({
                open: true,
                type: '',
                id: itemId,
                transferId: '',
                typeDelete: 'cloth'
            });
        }
    }

    const openDeleteModalTransfer = (itemId, transferId) => {
        setModalDelete({
            open: true,
            type: '',
            id: itemId,
            transferId: transferId,
            typeDelete: 'transfer'
        });
    }

    const handleDelete = (itemId) => {

        setBackupOrder({...order});
        const updatedOrder = {...order};
        updatedOrder.clothAggregated[itemId].isDeleted = !updatedOrder.clothAggregated[itemId].isDeleted;

        setIsChanges(true);
        setOrder({...updatedOrder});
    };
    const handleDeleteTransfer = (clothId, transferItem) => {
        const updatedOrder = {...order};
        Object.keys(updatedOrder.clothAggregated[clothId].transfers).forEach(transferId => {
            if(transferItem === transferId) {
                updatedOrder.clothAggregated[clothId].transfers[transferItem].isDeleted = !updatedOrder.clothAggregated[clothId].transfers[transferItem].isDeleted;
            }
        });

        setIsChanges(true);
        setOrder({...updatedOrder});
    };

    const uniqueItems = order?.items?.clothes.reduce((unique, item) => {
        if (!unique.some(obj => obj.id === item.id)) {
            unique.push(item);
        }
        return unique;
    }, []);

    const handleNoteChange = (id, text) => {
        setNotes((currentNotes) => {
            const noteIndex = currentNotes.findIndex(note => note.id === id);

            if (noteIndex > -1) {
                if (text.trim() === '') {
                    return currentNotes.filter(note => note.id !== id);
                } else {
                    const updatedNotes = [...currentNotes];
                    updatedNotes[noteIndex].note = text;
                    return updatedNotes;
                }
            } else {
                if (text.trim() !== '') {
                    return [...currentNotes, {id: id, note: text}];
                }
            }

            return currentNotes;
        });
        setIsChanges(true);
    };

    const getOnStockTransfer = (id) => order.items?.transfer?.find((item) => item.id.toString() === id.toString());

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
                    <ConfirmDelete
                        t={t}
                        open={modalDelete.open}
                        type={modalDelete.type}
                        setOpen={(value) => {
                            if (value && modalDelete.type !== 'last') {
                                if (modalDelete.typeDelete === 'cloth') {
                                    handleDelete(modalDelete.id);
                                } else {
                                    handleDeleteTransfer(modalDelete.id, modalDelete.transferId);
                                }
                            }
                            setModalDelete({
                                open: false,
                                type: '',
                                id: '',
                                transferId: '',
                                typeDelete: 'cloth'
                            });
                        }}/>
                    <ConfirmModal
                        t={t}
                        title={t('clothes.confirmation')}
                        description={t('clothes.doYouWantToConfirmSaving')}
                        save={t('common.save')}
                        cancel={t('common.close')}
                        open={openModalConfirm}
                        setOpen={(value) => {
                            setOpenModalConfirm(false);
                            if (value) confirmOrder();
                        }}/>
                    <ConfirmModal
                        t={t}
                        open={openModalBack}
                        title={t('clothes.unsavedChanges')}
                        description={t('clothes.goBackFromEdit')}
                        save={t('clothes.keepEditing')}
                        cancel={t('clothes.discard')}
                        setOpen={(value) => {
                            setOpenModalBack(false);
                            if (!value) navigation.goBack();
                        }}/>
                    <SafeAreaView style={styles.container}>
                        <View style={styles.headerNav}>
                            <TouchableOpacity
                                style={styles.headerBtn}
                                onPress={() => {
                                    if(isChanges) setOpenModalBack(true);
                                    else navigation.goBack();
                                }}
                            >
                                <Image source={require('../../assets/images/clothes/arrow_back.png')}
                                       style={{width: 24, height: 24}}/>
                            </TouchableOpacity>
                        </View>

                        {order && order.id !== null && order.object && (
                            <View style={{flex: 1}}>
                                <ScrollView style={styles.list} contentContainerStyle={{flexGrow: 1}} bounces={false}>
                                    <View style={{flex: 1}}>
                                        <View style={styles.headerInfoBar}>
                                            <View style={styles.headerBar}>
                                                <Text style={styles.headerTitle}>
                                                    {t('seller.order_edit')} #{order?.fake_id || order?.id}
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
                                                        <Text
                                                            style={styles.noteText}>
                                                            {`${t('clothes.products')}: ${uniqueItems.length}`}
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
                                                justifyContent: 'space-between',
                                            }}>
                                            <View>
                                                <Text style={styles.title}>{t('clothes.cloth')}
                                                </Text>
                                                {order?.items?.clothes.length > 0 && uniqueItems.map((item, index) => (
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
                                                                             color={item.noticeStatus === 0 ? '#649E31' : item.noticeStatus === 1 ? '#EFBE29' : '#DD3D3B'}/>
                                                            </View>
                                                            {!order.clothAggregated[item.id].isDeleted && (
                                                                <View
                                                                    style={{flexDirection: 'row', marginLeft: 30}}>
                                                                    <Text
                                                                        style={{
                                                                            ...styles.noteText,
                                                                            marginTop: 12,
                                                                            marginRight: 15,
                                                                            marginBottom: 8
                                                                        }}
                                                                    >
                                                                        {`${t('clothes.quantity')}: ${totalInReceivers(order?.clothAggregated[item.id].receivers)}`}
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
                                                                            fontWeight: (totalInReceivers(order?.clothAggregated[item.id].receivers) - item?.whAmount) > 0 ? '700' : '400'
                                                                        }}>
                                                                            {item?.whAmount || '0'}
                                                                        </Text>
                                                                    </Text>
                                                                </View>
                                                            )}
                                                            {item?.diffRequired <= 0 && !order.clothAggregated[item.id].isDeleted && (
                                                                <TouchableOpacity onPress={() => {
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
                                                                            marginLeft: 30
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
                                                            {(totalInReceivers(order?.clothAggregated[item.id].receivers) - item?.whAmount) > 0 && !order.clothAggregated[item.id].isDeleted && (
                                                                <TouchableOpacity onPress={() => {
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
                                                            )}

                                                            <Text
                                                                style={{
                                                                    ...styles.noteText,
                                                                    fontWeight: '700'
                                                                }}
                                                            >
                                                                {t('seller.note')}
                                                            </Text>
                                                            <TextInput
                                                                placeholderTextColor='#B5C2D2'
                                                                multiline
                                                                placeholder={t('clothes.exampleNote')}
                                                                style={{...textInputStyles.input, width: '100%', height: 75, marginBottom: 8}}
                                                                keyboardType='default'
                                                                value={notes.find(note => note.id === item.id)?.note || ''}
                                                                onChangeText={(text) => handleNoteChange(item.id, text)}
                                                            />

                                                            {!order.clothAggregated[item.id].isDeleted ? (
                                                                <TouchableOpacity
                                                                    style={[
                                                                        styles.buttonDelete,
                                                                        {marginTop: 12},
                                                                    ]}
                                                                    onPress={() => openDeleteModalClothes(item.id)}
                                                                >
                                                                    <View
                                                                        style={{flexDirection: 'row', justifyContent: 'center', alignItems: 'center'}}>
                                                                        <Image
                                                                            source={require('../../assets/images/clothes/delete.png')}
                                                                            style={{
                                                                                width: 24,
                                                                                height: 24,
                                                                                resizeMode: 'contain',
                                                                                marginRight: 10
                                                                            }}/>
                                                                        <Text style={[styles.buttonTitle]}>
                                                                            {t('clothes.delete')}
                                                                        </Text>
                                                                    </View>
                                                                </TouchableOpacity>
                                                            ) : (
                                                                <TouchableOpacity
                                                                    style={[
                                                                        styles.buttonUndo,
                                                                        {marginTop: 12},
                                                                    ]}
                                                                    onPress={() => handleDelete(item.id)}
                                                                >
                                                                    <View style={{
                                                                        flexDirection: 'row',
                                                                        justifyContent: 'space-between'
                                                                    }}>
                                                                        <Text style={styles.noteText}>
                                                                            Item deleted.
                                                                        </Text>
                                                                        <View
                                                                            style={{
                                                                                flexDirection: 'row',
                                                                                alignItems: 'center',
                                                                                justifyContent: 'center'
                                                                            }}>
                                                                            <Image
                                                                                source={require('../../assets/images/clothes/undoIcon.png')}
                                                                                style={{
                                                                                    width: 24,
                                                                                    height: 24,
                                                                                    resizeMode: 'contain',
                                                                                    marginRight: 10
                                                                                }}/>
                                                                            <Text style={[styles.buttonTitle]}>
                                                                                {t('clothes.undo')}
                                                                            </Text>
                                                                        </View>
                                                                    </View>
                                                                </TouchableOpacity>
                                                            )}

                                                            {(!order.clothAggregated[item.id].isDeleted && parseTransfers(item?.meta?.itemAssignedTransfers).length > 0) && (
                                                                <TouchableWithoutFeedback
                                                                    onPress={() => toggleItem(item.reservation_id)}>
                                                                    <View
                                                                        style={{
                                                                            flexDirection: 'row',
                                                                            paddingTop: 16,
                                                                            alignItems: 'center',
                                                                            justifyContent: 'space-between',
                                                                            borderTopWidth: 0.5,
                                                                            borderColor: '#D2DEEF',
                                                                            marginHorizontal: -16,
                                                                            marginTop: 16,
                                                                            paddingHorizontal: 16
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

                                                            {openItems[item.reservation_id] && !order.clothAggregated[item.id].isDeleted && (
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
                                                                            <View style={{ justifyContent: 'space-between', flexDirection: 'row' }}>
                                                                                <Text
                                                                                    style={styles.title}>{transferItem.name}</Text>
                                                                                <FontAwesome style={{paddingBottom: 12}} name="circle" size={10}
                                                                                             color={getOnStockTransfer(transferItem.id)?.onStock >= totalInReceivers(order?.clothAggregated[item.id].receivers) ? '#649E31' : (getOnStockTransfer(transferItem.id)?.onStock <= totalInReceivers(order?.clothAggregated[item.id].receivers) && getOnStockTransfer(transferItem.id)?.onStock > 0) ? '#EFBE29' : '#DD3D3B'}/>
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
                                                                                            }}>{totalInReceivers(order?.clothAggregated[item.id].receivers) || '0'}</Text>
                                                                                    </>
                                                                                </Text>
                                                                                <Text style={styles.noteText}>
                                                                                    {`${t('clothes.inWarehouse')}: `}
                                                                                    <Text
                                                                                        style={{
                                                                                            ...styles.noteText,
                                                                                            fontWeight: '700'
                                                                                        }}>{getOnStockTransfer(transferItem.id)?.onStock || '0'}</Text>
                                                                                </Text>
                                                                            </View>
                                                                            {!order.clothAggregated[item.id].transfers[transferItem.id]?.isDeleted ? (
                                                                                <TouchableOpacity
                                                                                    style={[
                                                                                        styles.buttonDelete,
                                                                                        {marginTop: 12},
                                                                                    ]}
                                                                                    onPress={() => openDeleteModalTransfer(item.id, transferItem.id)}
                                                                                >
                                                                                    <View
                                                                                        style={{flexDirection: 'row', justifyContent: 'center', alignItems: 'center'}}>
                                                                                        <Image
                                                                                            source={require('../../assets/images/clothes/delete.png')}
                                                                                            style={{
                                                                                                width: 24,
                                                                                                height: 24,
                                                                                                resizeMode: 'contain',
                                                                                                marginRight: 10
                                                                                            }}/>
                                                                                        <Text
                                                                                            style={[styles.buttonTitle]}>
                                                                                            {t('clothes.delete')}
                                                                                        </Text>
                                                                                    </View>
                                                                                </TouchableOpacity>
                                                                            ) : (
                                                                                <TouchableOpacity
                                                                                    style={[
                                                                                        styles.buttonUndo,
                                                                                        {marginTop: 12},
                                                                                    ]}
                                                                                    onPress={() => handleDeleteTransfer(item.id, transferItem.id)}
                                                                                >
                                                                                    <View style={{
                                                                                        flexDirection: 'row',
                                                                                        justifyContent: 'space-between'
                                                                                    }}>
                                                                                        <Text style={styles.noteText}>
                                                                                            Item deleted.
                                                                                        </Text>
                                                                                        <View
                                                                                            style={{
                                                                                                flexDirection: 'row',
                                                                                                alignItems: 'center',
                                                                                                justifyContent: 'center'
                                                                                            }}>
                                                                                            <Image
                                                                                                source={require('../../assets/images/clothes/undoIcon.png')}
                                                                                                style={{
                                                                                                    width: 24,
                                                                                                    height: 24,
                                                                                                    resizeMode: 'contain',
                                                                                                    marginRight: 10
                                                                                                }}/>
                                                                                            <Text
                                                                                                style={[styles.buttonTitle]}>
                                                                                                {t('clothes.undo')}
                                                                                            </Text>
                                                                                        </View>
                                                                                    </View>
                                                                                </TouchableOpacity>
                                                                            )}
                                                                        </View>
                                                                    ))}
                                                                </View>
                                                            )}
                                                        </View>
                                                    </>
                                                ))}

                                            </View>
                                            <View style={{
                                                paddingVertical: 16,
                                                backgroundColor: 'white',
                                                marginHorizontal: -20,
                                                paddingHorizontal: 20
                                            }}>
                                                <TouchableOpacity
                                                    style={[
                                                        styles.button,
                                                        {minHeight: 40, marginTop: 10},
                                                    ]}
                                                    onPress={() => setOpenModalConfirm(true)}
                                                >
                                                    <Text style={[
                                                        styles.buttonTitle,
                                                        {overflow: 'visible', zIndex: 101}
                                                    ]}>
                                                        {t('common.save')}
                                                    </Text>
                                                </TouchableOpacity>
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

ClothesEditScreen.propTypes = {
    navigation: PropTypes.object.isRequired,
    route: PropTypes.object.isRequired,
    _getTransfersInfo: PropTypes.func,
    _confirmTransfer: PropTypes.func,
    _returnToPickingTab: PropTypes.func,
    _getShelfsList: PropTypes.func,
    _saveClothOrder: PropTypes.func,
    curOrderInfo: PropTypes.object,
    shelfsList: PropTypes.array,
};

export default connect(mapStateToProps, mapDispatchToProps)(ClothesEditScreen);
