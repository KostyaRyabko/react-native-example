import React, {useEffect, useState} from "react";
import {Modal, Text, TouchableOpacity, useWindowDimensions, View} from "react-native";
import {modalStyle} from "./style";
import {orderStyle} from "../style";
import {AntDesign} from '@expo/vector-icons';
import AutocompleteInput from "../../../components/AutocompleteInput";
import CheckboxField from "../../../components/CheckboxFieldNew";
import { Host } from 'react-native-portalize';


const ConfirmDeleteModal = ({open, t, setOpen, type}) => {
    const {styles} = orderStyle();
    const {modalStyles} = modalStyle();

    return (
        <Modal visible={open} transparent>
            <Host>
                <View style={modalStyles.modalWrapper}>
                    <View style={modalStyles.modalContent}>
                        <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
                            <Text style={modalStyles.headerTitle}>
                                {type === 'last' ? t('clothes.unableToRemove') : t('clothes.confirmation')}
                            </Text>
                            <TouchableOpacity onPress={() => setOpen(false)}>
                                <AntDesign name="close" size={24} color="#4A6671"/>
                            </TouchableOpacity>
                        </View>

                        <Text style={{...modalStyles.headerTitle, textAlign: 'center', marginTop: 16, fontWeight: '400', fontSize: 16}}>
                            {type === 'last' ? t('clothes.lastDeleteProduct') : t('clothes.doYouWantToConfirmSaving')}
                        </Text>

                        <View style={{...modalStyles.buttonsWrapper, flexDirection: 'column'}}>
                            <TouchableOpacity
                                style={[
                                    styles.button,
                                    {width: '100%'},
                                ]}
                                onPress={() => setOpen(true)}
                            >
                                <View
                                    style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'center'}}>
                                    <Text style={[styles.buttonTitle]}>
                                        {type === 'last' ? t('clothes.gotIt') : t('common.save')}
                                    </Text>
                                </View>
                            </TouchableOpacity>
                            {type !== 'last' && (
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
                            )}
                        </View>
                    </View>
                </View>
            </Host>
        </Modal>
    );
}

export default React.memo(ConfirmDeleteModal);