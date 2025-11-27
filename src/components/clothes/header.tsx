import React, {memo, useState} from 'react';
import {View, Text, TouchableOpacity, Image, TouchableWithoutFeedback} from 'react-native';
import moment from 'moment';

import LocalizationContext from "../../context/LocalizationContext";
import {useClothesCommonStyle} from "../../styles/clothesCommon";
import * as Linking from "expo-linking";

interface Props {
    navigation: object;
    order: object;
    countProducts: string;
}

const HeaderClothes = ({navigation, order, countProducts}: Props): JSX.Element => {
    const [openAdditionalInfo, setOpenAdditionalInfo] = useState(false);
    const {styles} = useClothesCommonStyle();
    const {t} = React.useContext(LocalizationContext);

    return <View style={styles.headerInfoBar}>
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
                        style={styles.noteText}>{`${t('clothes.products')}: ${countProducts}`}</Text>
                </View>
                <TouchableWithoutFeedback
                    onPress={() => setOpenAdditionalInfo(!openAdditionalInfo)}>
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
                        <Image
                            style={{
                                ...styles.iconAction,
                                transform: [{rotate: openAdditionalInfo ? '180deg' : '0deg'}]
                            }}
                            source={require('../../assets/images/clothes/arrowDown.png')}
                        />
                    </View>
                </TouchableWithoutFeedback>
                {openAdditionalInfo && (
                    <View style={{marginTop: 12}}>
                        <Text
                            style={{...styles.subTitleNote}}>{t('clothes.additionalInformation')}</Text>
                        <View style={{flexDirection: 'row', paddingVertical: 6}}>
                            <Image
                                style={styles.iconAction}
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
                            <Text style={styles.noteText}>{order.customer.name}</Text>
                        </View>
                        {order.secondary_phone && order.secondary_name && (
                            <View style={{flexDirection: 'row'}}>
                                <Image
                                    style={styles.iconAction}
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
    </View>
};

export default memo(HeaderClothes);
