import React, {useMemo, useState} from "react";
import {Modal, Text, TouchableOpacity, View} from "react-native";
import {modalStyle} from "./style";
import {orderStyle} from "../style";
import {AntDesign} from '@expo/vector-icons';
import {ScrollView} from "react-native-gesture-handler";

const ReceiversModal = ({open, modalName, t, setOpen, modalCompany, perPackage, receivers, type}) => {
    const {styles} = orderStyle();
    const {modalStyles} = modalStyle();
    const [total, setTotal] = useState(0);
    const [currentReceivers, setReceivers] = useState(receivers);

    useMemo(() => {
        if (currentReceivers.length > 0) {
            let _total = 0;
            if (type === 'list') {
                currentReceivers.forEach((item) => {
                    _total = _total + item.amount;
                });
            }
            setTotal(_total);
        }
    }, [currentReceivers]);
    useMemo(() => {
        setReceivers(receivers);
    }, [receivers]);

    const forCompany = () => {
        if (currentReceivers.length > 0) {
            return currentReceivers.find((item) => item.id === 0);
        }
    }

    const onlyCompany = receivers.length === 1 && forCompany();

    const increaseAmount = (id) => {
        setReceivers(currentReceivers.map(receiver => {
            if (receiver.id === id) {
                return {...receiver, amount: receiver.amount + perPackage};
            }
            return receiver;
        }));
    };

    const decreaseAmount = (id) => {
        setReceivers(currentReceivers.map(receiver => {
            if (receiver.id === id && receiver.amount > 0 && total > perPackage) {
                return {
                    ...receiver,
                    amount: (perPackage > receiver.amount) ? 0 : receiver.amount - perPackage
                };
            }
            return receiver;
        }));
    };

    return (
        <Modal visible={open} transparent>
            <View style={modalStyles.modalWrapper}>
                <View style={modalStyles.modalContent}>
                    <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
                        <Text style={modalStyles.headerTitle}>
                            {type === 'list' ? t('clothes.listReceivers') : t('clothes.receivers')}
                        </Text>
                        <TouchableOpacity onPress={() => setOpen(false)}>
                            <AntDesign name="close" size={24} color="#4A6671"/>
                        </TouchableOpacity>
                    </View>

                    {type === 'list' ? (
                        <Text style={{...modalStyles.headerTitle, fontSize: 14, paddingVertical: 8}}>
                            {modalName}
                        </Text>
                    ) : (
                        <Text style={{...modalStyles.headerTitle, fontSize: 14, paddingVertical: 8}}>
                            {`${t('order.title')} #${modalName}`}
                        </Text>
                    )}

                    <ScrollView>
                        {type === 'list' && (
                            <>
                                {!onlyCompany && (
                                    <>
                                        <Text style={{...modalStyles.headerTitle, fontSize: 14}}>
                                            {t('clothes.forEmployees')}:
                                        </Text>
                                        <View style={modalStyles.receiversTable}>
                                            {currentReceivers.map((item, index) => (
                                                item.id !== 0 && (
                                                    <View style={modalStyles.receiversItem}>
                                                        <View style={{flexDirection: 'row'}}>
                                                            <Text
                                                                style={{...modalStyles.headerTitle, fontSize: 14, fontWeight: '400'}}>{index + 1} </Text>
                                                            <Text
                                                                style={{...modalStyles.headerTitle, fontSize: 14, fontWeight: '400'}}>{item.name}</Text>
                                                        </View>
                                                        <View style={{flexDirection: 'row', alignItems: 'center'}}>
                                                            <TouchableOpacity onPress={() => {
                                                                if (item.amount > 0 && total > perPackage) decreaseAmount(item.id)
                                                            }}>
                                                                <View style={modalStyles.btnAction}>
                                                                    <Text style={{fontSize: 14}}>-</Text>
                                                                </View>
                                                            </TouchableOpacity>
                                                            <View style={modalStyles.receiversCount}>
                                                                <Text
                                                                    style={{...modalStyles.headerTitle, fontSize: 14, fontWeight: '400'}}>{item.amount}</Text>
                                                            </View>
                                                            <TouchableOpacity onPress={() => increaseAmount(item.id)}>
                                                                <View style={modalStyles.btnAction}>
                                                                    <Text style={{fontSize: 14}}>+</Text>
                                                                </View>
                                                            </TouchableOpacity>
                                                        </View>
                                                    </View>
                                                )
                                            ))}
                                        </View>
                                    </>
                                )}
                                {forCompany() && (
                                    <>
                                        <Text style={{...modalStyles.headerTitle, fontSize: 14, marginTop: 12}}>
                                            {t('clothes.forCompany')}:
                                        </Text>
                                        <View style={modalStyles.receiversTable}>
                                            <View style={{...modalStyles.receiversItem, borderWidth: 0}}>
                                                <View style={{flexDirection: 'row'}}>
                                                    <Text
                                                        style={{...modalStyles.headerTitle, fontSize: 14, fontWeight: '400'}}>{t('clothes.quantityPerCompany')}</Text>
                                                </View>

                                                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                                                    <TouchableOpacity onPress={() => {
                                                        if (forCompany()?.amount > 0 && total > 1) decreaseAmount(forCompany()?.id)
                                                    }}>
                                                        <View style={modalStyles.btnAction}>
                                                            <Text style={{fontSize: 14}}>-</Text>
                                                        </View>
                                                    </TouchableOpacity>
                                                    <View style={modalStyles.receiversCount}>
                                                        <Text
                                                            style={{...modalStyles.headerTitle, fontSize: 14, fontWeight: '400'}}>{forCompany()?.amount || 0}</Text>
                                                    </View>
                                                    <TouchableOpacity onPress={() => increaseAmount(forCompany()?.id)}>
                                                        <View style={modalStyles.btnAction}>
                                                            <Text style={{fontSize: 14}}>+</Text>
                                                        </View>
                                                    </TouchableOpacity>
                                                </View>
                                            </View>
                                        </View>
                                    </>
                                )}
                            </>
                        )}
                    </ScrollView>

                    {total <= perPackage && (
                        <View style={{alignItems: 'flex-end', width: '100%', marginTop: 6}}>
                            <Text
                                style={{...modalStyles.headerTitle, fontSize: 14, fontWeight: '400', color: '#DD3D3B'}}>{t('clothes.lastCannotDeleted')}</Text>
                        </View>
                    )}

                    <View style={{alignItems: 'flex-end', width: '100%', marginTop: 12}}>
                        <Text
                            style={{...modalStyles.headerTitle, color: '#649E31'}}>{`${t('clothes.total')}: ${total}`}</Text>
                    </View>

                    <View style={{...modalStyles.buttonsWrapper, flexDirection: 'column'}}>
                        <TouchableOpacity
                            style={[
                                styles.button,
                                {width: '100%'},
                            ]}
                            onPress={() => setOpen(currentReceivers)}
                        >
                            <View
                                style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'center'}}>
                                <Text style={[styles.buttonTitle]}>
                                    {t('common.save')}
                                </Text>
                            </View>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={[
                                styles.buttonSecondary,
                                {marginTop: 12, width: '100%'},
                            ]}
                            onPress={() => setOpen(false)}
                        >
                            <View
                                style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'center'}}>
                                <Text style={[styles.buttonTitle]}>
                                    {t('common.close')}
                                </Text>
                            </View>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
}

export default React.memo(ReceiversModal);