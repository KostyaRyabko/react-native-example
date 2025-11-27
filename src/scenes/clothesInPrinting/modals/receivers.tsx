import React, {useMemo, useState} from "react";
import {Modal, Text, TouchableOpacity, View} from "react-native";
import {modalStyle} from "./style";
import {orderStyle} from "../style";
import {AntDesign} from '@expo/vector-icons';
import {ScrollView} from "react-native-gesture-handler";

const ReceiversModal = ({open, modalName, t, setOpen, modalCompany, receivers, type}) => {
    const {styles} = orderStyle();
    const {modalStyles} = modalStyle();
    const [total, setTotal] = useState(0);

    useMemo(() => {
        if (receivers.length > 0) {
            let _total = 0;
            if (type === 'list') {
                receivers.forEach((item) => {
                    _total = _total + item.amount;
                });
            } else {
                receivers.forEach((item) => {
                    item.clothes.forEach((itemClotes) => _total = _total + itemClotes.amount);
                });
            }
            setTotal(_total);
        }
    }, [receivers]);

    const forCompany = () => {
        if (receivers.length > 0) {
            return receivers.find((item) => item.id === 0);
        }
    }

    const onlyCompany = receivers.length === 1 && forCompany();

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
                        {type === 'list' ? (
                            <>
                                {!onlyCompany && (
                                    <>
                                        <Text style={{...modalStyles.headerTitle, fontSize: 14}}>
                                            {t('clothes.forEmployees')}:
                                        </Text>
                                        <View style={modalStyles.receiversTable}>
                                            {receivers.map((item, index) => (
                                                item.id !== 0 && (
                                                    <View style={modalStyles.receiversItem}>
                                                        <View style={{flexDirection: 'row'}}>
                                                            <Text
                                                                style={{...modalStyles.headerTitle, fontSize: 14, fontWeight: '400'}}>{forCompany() ? index : index + 1} </Text>
                                                            <Text
                                                                style={{...modalStyles.headerTitle, fontSize: 14, fontWeight: '400'}}>{item.name}</Text>
                                                        </View>
                                                        <View style={modalStyles.receiversCount}>
                                                            <Text
                                                                style={{...modalStyles.headerTitle, fontSize: 14, fontWeight: '400'}}>{item.amount}</Text>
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
                                                <View style={modalStyles.receiversCount}>
                                                    <Text
                                                        style={{...modalStyles.headerTitle, fontSize: 14, fontWeight: '400'}}>{forCompany()?.amount || 0}</Text>
                                                </View>
                                            </View>
                                        </View>
                                    </>
                                )}
                            </>
                        ) : (
                            receivers.length > 0 && receivers.map((item) => (
                                <>
                                    <View key={item.id}>
                                        <Text style={{...modalStyles.headerTitle, fontSize: 14, marginTop: 12}}>
                                            {item.name}
                                        </Text>
                                        <View style={modalStyles.receiversTable}>
                                            {item.clothes.length > 0 && item.clothes.map((itemClothes) => (
                                                <View key={itemClothes.cid}
                                                      style={{...modalStyles.receiversItem, borderWidth: 0}}>
                                                    <View style={{flexDirection: 'row'}}>
                                                        <Text
                                                            style={{...modalStyles.headerTitle, fontSize: 14, fontWeight: '400'}}>{itemClothes.name}</Text>
                                                    </View>
                                                    <View style={modalStyles.receiversCount}>
                                                        <Text
                                                            style={{...modalStyles.headerTitle, fontSize: 14, fontWeight: '400'}}>{itemClothes.amount}</Text>
                                                    </View>
                                                </View>
                                            ))}
                                        </View>
                                    </View>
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
                                                    <View style={modalStyles.receiversCount}>
                                                        <Text
                                                            style={{...modalStyles.headerTitle, fontSize: 14, fontWeight: '400'}}>{forCompany()?.amount || 0}</Text>
                                                    </View>
                                                </View>
                                            </View>
                                        </>
                                    )}
                                </>
                            ))
                        )}
                    </ScrollView>

                    <View style={{alignItems: 'flex-end', width: '100%', marginTop: 12}}>
                        <Text
                            style={{...modalStyles.headerTitle, color: '#649E31'}}>{`${t('clothes.total')}: ${total}`}</Text>
                    </View>

                    <View style={modalStyles.buttonsWrapper}>
                        <TouchableOpacity
                            style={[
                                styles.buttonSecondary,
                                {width: '100%'},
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