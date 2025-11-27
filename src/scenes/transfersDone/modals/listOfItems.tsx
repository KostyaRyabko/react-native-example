import React, {useEffect, useState} from "react";
import {Modal, Text, TouchableOpacity, useWindowDimensions, View} from "react-native";
import {modalStyle} from "./style";
import {orderStyle} from "../style";
import {AntDesign} from '@expo/vector-icons';
import AutocompleteInput from "../../../components/AutocompleteInput";
import CheckboxField from "../../../components/CheckboxFieldNew";
import {ScrollView} from "react-native-gesture-handler";

const ListOfItemsModal = ({open, t, setOpen, items}) => {
    const {styles} = orderStyle();
    const {modalStyles} = modalStyle();


    return (
        <Modal visible={open} transparent>
            <View style={modalStyles.modalWrapper}>
                <View style={modalStyles.modalContent}>
                    <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
                        <Text style={modalStyles.headerTitle}>
                            {t('clothes.listOfItems')}
                        </Text>
                        <TouchableOpacity onPress={() => setOpen(false)}>
                            <AntDesign name="close" size={24} color="#4A6671"/>
                        </TouchableOpacity>
                    </View>

                    <ScrollView>
                        <View style={modalStyles.receiversTable}>
                            {items && Object.values(items)?.length > 0 && Object.values(items).map((itemClothes, index) => (
                                <View key={index} style={{...modalStyles.receiversItem, borderWidth: 0}}>
                                    <View style={{flexDirection: 'row'}}>
                                        <Text
                                            style={{...modalStyles.headerTitle, fontSize: 14, fontWeight: '400'}}>{itemClothes.cloth.name}</Text>
                                    </View>
                                    <View style={modalStyles.receiversCount}>
                                        <Text style={{...modalStyles.headerTitle, fontSize: 14, fontWeight: '400'}}>{itemClothes.cloth.amount}</Text>
                                    </View>
                                </View>
                            ))}
                        </View>
                    </ScrollView>

                    <View style={{...modalStyles.buttonsWrapper, flexDirection: 'column'}}>
                        <TouchableOpacity
                            style={[
                                styles.buttonSecondary,
                                {marginTop: 26, width: '100%'},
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

export default React.memo(ListOfItemsModal);