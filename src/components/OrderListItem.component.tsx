import React, { memo } from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import moment from 'moment';

import { OrderListItemProps } from '../types';
import {Colors, useCommonStyle} from '../styles';
import { getStatusColor } from '../utils';

interface Props {
  item: OrderListItemProps;
  onPress: () => any;
}

const getOrderIdData = (order: OrderListItemProps): JSX.Element => {
    const {common} = useCommonStyle();
  if (order.date !== '')
    return (
      <View style={common.itemIdWrapper}>
        <Text style={common.itemId}>#{order.fake_id || order.id}</Text>
        <Text style={common.itemDate}>
          {moment(order.date).format('DD-MM-YY')}
        </Text>
      </View>
    );

  if (order.date === '')
    return (
      <View style={common.itemIdWrapper}>
        <Text style={common.itemId}>#{order.fake_id || order.id}</Text>
      </View>
    );
};

const OrderListItem = ({ item, onPress }: Props): JSX.Element => {
    const {common} = useCommonStyle();
    const getColorAddress = (item) => {
        let shippingId = item.shipping_id.slice(2);

        switch (parseInt(shippingId)){
            case 2587: return '#281F5E';
            case 2614: return '#E8E6F1';
            case 3267: return '#FFD555';
            case 4009: return '#EFBE29';
            case 3521: return '#FFEDB7';
            case 2585: return '#425E69';
            case 2584: return '#283C44';
            case 2212: return '#B6120D';
            case 2675: return '#FDC6C9';
            case 2213: return '#8D2696';
            case 2312: return '#E5BDE9';
            case 2204: return '#206343';
            case 2205: return '#A3D8BF';
            case 2955: return '#E16D01';
            case 2940: return '#E49245';
            case 3820: return '#55499B';
            case 3878: return '#BFB9E4';
            case 4063: return '#4E2C5A';
            case 4064: return '#C2A6CC';
            case 2672: return '#1D5D72';
            case 4059: return '#548B24';
            case 4080: return 'rgba(100, 158, 49, 0.50)';
            case 4057: return '#2A5703';
        }

        return item.shippingCode === 'LEVBYTE' ? Colors.red : Colors.black;
    }
    return <TouchableOpacity key={item.id} onPress={onPress}>
        <View style={common.itemRow}>
            <View style={common.itemIcon}>
                {item.type === 1 && (
                    <Image
                        style={common.itemImage}
                        source={require('../assets/images/Received.png')}
                    />
                )}
                {item.type === 2 && (
                    <Image
                        style={common.itemImage}
                        source={require('../assets/images/Return.png')}
                    />
                )}
            </View>

            {getOrderIdData(item)}

            <View style={common.itemListData}>
                <Text style={common.itemName}>{`${item.address} ${item.city}`} </Text>
                 <Text style={common.itemName}>{`${item.city}`} </Text>
                {item.shipping_name.length > 0 &&
                    <Text style={{
                        ...common.itemName,
                        color: getColorAddress(item)
                    }}>
                        {item.shipping_name}
                    </Text>
                }
            </View>
            <View
                style={{
                    ...common.itemPositionsWrapper,
                    backgroundColor: getStatusColor(item.status),
                }}
            >
                <Text style={common.itemPositions}>{item.positions}</Text>
            </View>
        </View>
    </TouchableOpacity>
};

export default memo(OrderListItem);
