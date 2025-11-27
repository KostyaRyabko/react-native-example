import React from "react";
import {Modal, Text, TouchableOpacity, View} from "react-native";
import {modalStyle} from "./style";
import {orderStyle} from "../style";
import {AntDesign} from '@expo/vector-icons';
import {Host} from 'react-native-portalize';


const ConfirmModal = ({open, t, setOpen, title, description, save, cancel}) => {
    const {styles} = orderStyle();
    const {modalStyles} = modalStyle();

    return (
        <Modal visible={open} transparent>
            <Host>
                <View style={modalStyles.modalWrapper}>
                    <View style={modalStyles.modalContent}>
                        <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
                            <Text style={modalStyles.headerTitle}>
                                {title}
                            </Text>
                            <TouchableOpacity onPress={() => setOpen(false)}>
                                <AntDesign name="close" size={24} color="#4A6671"/>
                            </TouchableOpacity>
                        </View>

                        <Text
                            style={{...modalStyles.headerTitle, textAlign: 'center', marginTop: 16, fontWeight: '400', fontSize: 16}}>
                            {description}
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
                                        {save}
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
                                        {cancel}
                                    </Text>
                                </View>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Host>
        </Modal>
    );
}

export default React.memo(ConfirmModal);