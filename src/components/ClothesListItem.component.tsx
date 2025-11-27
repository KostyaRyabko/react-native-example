import React, {memo} from 'react';
import {View, Text, TouchableOpacity, Image} from 'react-native';
import moment from 'moment';

import {OrderListItemProps} from '../types';
import {Colors, useCommonStyle} from '../styles';
import {getStatusColor} from '../utils';
import LocalizationContext from "../context/LocalizationContext";

interface Props {
    item: OrderListItemProps;
    type: string;
    onPress: () => any;
}

const ClothesListItem = ({item, onPress, type}: Props): JSX.Element => {
    const {common} = useCommonStyle();
    const {t} = React.useContext(LocalizationContext);

    const getOrderIdData = (order: OrderListItemProps): JSX.Element => {
        const {common} = useCommonStyle();
        if (order.created_at !== '')
            return (
                <View style={common.itemNewIdWrapper}>
                    <Text style={common.itemNewId}>#{order.fake_id || order.id}</Text>
                    <Text style={common.itemNewNameGray}>
                        {`${t('clothes.created')}: ${moment(order.created_at).format('YYYY-MM-DD')}`}
                    </Text>
                </View>
            );

        if (order.created_at === '')
            return (
                <View style={common.itemNewIdWrapper}>
                    <Text style={common.itemNewId}>#{order.fake_id || order.id}</Text>
                </View>
            );
    };

    return <TouchableOpacity key={item.id} onPress={onPress}>
        <View style={{...common.itemNewRow, flex: 1}}>
            <View style={{...common.itemListData, flex: 1, width: '100%'}}>
                <View style={{flex: 1, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
                    <View style={{flexDirection: 'row'}}>
                        <View style={common.itemIcon}>
                            <Image
                                style={common.itemImage}
                                source={require('../assets/images/clothes/box.png')}
                            />
                        </View>
                        {getOrderIdData(item)}
                    </View>

                    <View style={{flexDirection: 'row'}}>
                        {item.customer_message && (
                            <Image
                                style={{width: 40, height: 40, resizeMode: 'contain', marginRight: 10}}
                                source={require('../assets/images/clothes/messageIcon.png')}
                            />
                        )}
                        <View style={{...common.itemPositionsNewWrapper}}>
                            <Text style={common.itemNewPositions}>
                                {item?.newTotalPositions || '0'}
                                {(item?.not_enough_items > 0 && item.status !== 10 && item.status !== 1) && (
                                <>
                                    <Text style={common.itemNewPositions}> / </Text>
                                    <Text style={{...common.itemNewPositions, color: '#DD3D3B'}}>
                                        {item?.not_enough_items || '0'}
                                    </Text>
                                </>
                                )}
                            </Text>
                        </View>
                    </View>
                </View>
                {type === 'transfers' ? (
                    <View style={{flexDirection: 'column', marginTop: 16}}>
                        <Text style={{...common.itemNewNameGray}}>{t('clothes.company')}:</Text>
                        <Text style={{...common.itemNewName}}>{item?.customer?.name}</Text>
                    </View>
                ) : (
                    <View
                        style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginTop: 16}}>
                        <View style={{flexDirection: 'column', maxWidth: '30%'}}>
                            <Text style={{...common.itemNewNameGray}}>{t('clothes.company')}:</Text>
                            <Text style={{...common.itemNewName}}>{item?.customer.name}</Text>
                        </View>
                        <View style={{flexDirection: 'column', maxWidth: '30%'}}>
                            <Text style={{...common.itemNewNameGray}}>{t('seller.address')}:</Text>
                            <Text style={{...common.itemNewName}}>{item?.object?.address}</Text>
                        </View>
                        <View style={{flexDirection: 'column', maxWidth: '30%'}}>
                            <Text style={{...common.itemNewNameGray}}>{t('clothes.deliveryDate')}:</Text>
                            <Text style={{...common.itemNewName}}>{item?.date}</Text>
                        </View>
                    </View>
                )}
            </View>
        </View>
    </TouchableOpacity>
};

export default memo(ClothesListItem);
