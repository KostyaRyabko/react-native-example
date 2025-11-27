import React, {useEffect, useRef, useState} from 'react';
import {connect} from 'react-redux';
import PropTypes from 'prop-types';
import {
    SafeAreaView,
    Text,
    View,
} from 'react-native';
import 'moment/locale/sv';
import {EventProvider} from 'react-native-outside-press';

import LocalizationContext from '../../context/LocalizationContext';
import {orderStyle} from './style';

import {confirmClothes, getTransfersInfo} from '../../actions/clothes';

import KeyboardAvoidingComponent from '../../components/KeyboardAvoidingComponent';
import {setLoadingVisible} from "../../actions/common";
import ReceiversModal from "../clothesInPrinting/modals/receivers";
import HeadActionsClothes from "../../components/clothes/headerActions";
import HeaderClothes from "../../components/clothes/header";
import SimpleClothesItem from "../../components/clothes/simpleClothesItem";
import SimpleTransferItem from "../../components/clothes/simpleTransferItem";
import ClothesContainer from "../../components/clothes/ClothesContainer";
import FooterClothes from "../../components/clothes/footer";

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

const ClothesItemScreen = ({
                               navigation,
                               route,
                               _getTransfersInfo,
                               _confirmClothes,
                               curOrderInfo,
                           }) => {
    const {styles} = orderStyle();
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
    const [itemsData, setItemsData] = useState([]);
    const [itemsTransfers, setItemsTransfers] = useState([]);
    const [modalReceivers, setModalReceivers] = useState({
        open: false,
        modalName: '',
        modalCompany: '',
        receivers: [],
        type: 'list'
    });

    useEffect(() => {
        isMountedRef.current = true;
        if (isMountedRef.current) {
            if (route.params && route.params.order) {
                setOrder(route.params.order);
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

                    setItemsTransfers([...tmpItems]);
                }
                if (_curOrderInfo.items?.clothes.length > 0) {
                    const tmpItems = _curOrderInfo.items?.clothes.map(item => ({
                        ...item,
                        isChecked: false,
                    }));

                    setItemsData([...tmpItems]);
                }
            }
        }
        return () => {
            setItemsTransfers([]);
            setItemsData([]);
            isMountedRef.current = false;
        };
    }, [curOrderInfo]);

    const handleCheckboxChange = (id) => {
        const newItemsData = [...itemsData];
        newItemsData.map((item) => {
            if (item.id === id) item.isChecked = !item.isChecked;
        });
        setItemsData(newItemsData);
    };

    const handleCheckboxChangeTransfers = (id) => {
        const newItemsData = [...itemsTransfers];
        newItemsData.map((item) => {
            if (item.id === id) item.isChecked = !item.isChecked;
        });
        setItemsTransfers(newItemsData);
    };

    const getInfo = (order) => {
        const formData = new FormData();
        formData.append('id', order.id);
        _getTransfersInfo(formData);
    };

    const confirmOrder = () => {
        setLoadingVisible(true);
        let formattedItems = itemsData.map(item => ({
            type: 'clothes',
            reservation_id: item.reservation_id,
            amount: item.amount,
        }));
        if (itemsTransfers.length > 0) {
            const tmpTransfers = itemsTransfers.map(item => ({
                type: 'transfers',
                reservation_id: item.reservation_id,
                amount: item.amount,
            }));
            formattedItems = [...formattedItems, ...tmpTransfers];
        }

        const formData = new FormData();
        formData.append('id', order.id);
        formData.append('rest', '0');
        formData.append('items', JSON.stringify(formattedItems));
        _confirmClothes(formData);
    };

    const uniqueItems = itemsData.reduce((unique, item) => {
        if (!unique.some(obj => obj.id === item.id)) {
            unique.push(item);
        }
        return unique;
    }, []);

    const isAllChecked = uniqueItems.every(item => (item?.isChecked && item.noticeStatus === 0)) && itemsTransfers.every(item => (item?.isChecked && item.onStock >= item.amount));

    return (
        <KeyboardAvoidingComponent>
            <EventProvider>
                <ReceiversModal
                    t={t}
                    open={modalReceivers.open}
                    modalName={modalReceivers.modalName}
                    receivers={modalReceivers.receivers}
                    type={modalReceivers.type}
                    setOpen={() => {
                        setModalReceivers({
                            open: false,
                            modalCompany: order.customer.name,
                            modalName: '',
                            receivers: [],
                            type: 'list'
                        })
                    }}/>
                <SafeAreaView style={styles.container}>
                    <HeadActionsClothes
                        order={order}
                        navigation={navigation}
                        isGallery={false}
                        onOpenGallery={() => {}}
                    />

                    {order && order.id !== null && order.object && (
                        <View style={{flex: 1}}>
                            <ClothesContainer>
                                <HeaderClothes
                                    navigation={navigation}
                                    order={order}
                                    countProducts={uniqueItems.length + itemsTransfers.length}
                                />
                                <View style={{...styles.content, flex: 1}}>
                                    <Text style={styles.title}>{t('clothes.cloth')}</Text>
                                    {itemsData.length > 0 && uniqueItems.map((item) => (
                                        <SimpleClothesItem
                                            key={item.id}
                                            item={item}
                                            order={order}
                                            handleCheckboxChange={handleCheckboxChange}
                                            setModalReceivers={setModalReceivers}
                                        />
                                    ))}
                                </View>

                                {itemsTransfers.length > 0 && (
                                    <View style={styles.content}>
                                        <Text style={styles.title}>{t('clothes.transfers')}</Text>
                                        {itemsTransfers.map((item) => (
                                            <SimpleTransferItem
                                                key={item.reservation_id}
                                                item={item}
                                                order={order}
                                                handleCheckboxChange={handleCheckboxChangeTransfers}
                                                setModalReceivers={setModalReceivers}
                                            />
                                        ))}
                                    </View>
                                )}
                                <FooterClothes
                                    confirm={confirmOrder}
                                    isAllChecked={isAllChecked}
                                    confirmText={t('clothes.readyForPrinting')}
                                />
                            </ClothesContainer>
                        </View>
                    )}
                </SafeAreaView>
            </EventProvider>
        </KeyboardAvoidingComponent>
    );
};

ClothesItemScreen.propTypes = {
    navigation: PropTypes.object.isRequired,
    route: PropTypes.object.isRequired,
    _getTransfersInfo: PropTypes.func,
    _confirmClothes: PropTypes.func,
    curOrderInfo: PropTypes.object,
};

export default connect(mapStateToProps, mapDispatchToProps)(ClothesItemScreen);
