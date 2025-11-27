import React, {useCallback, useState} from 'react';
import PropTypes from 'prop-types';
import {connect} from 'react-redux';
import {View, Text, TouchableOpacity, FlatList, RefreshControl} from 'react-native';
import {Feather, AntDesign, MaterialCommunityIcons, MaterialIcons} from '@expo/vector-icons';
// import Swipeable from 'react-native-swipeable';

import {setLoadingVisible} from '../../../actions/common';
import * as NavigationService from '../../../services/NavigationService';

import LocalizationContext from '../../../context/LocalizationContext';
import {driverStyle} from '../style';
import {Colors} from '../../../styles';
import {getStatusColor} from '../../../utils';
import moment from 'moment';
import {darkGray, text} from "../../../styles/colors";
import {getDriverDelivered, getDriverList} from "../../../actions/driver";

const mapDispatchToProps = (dispatch) => {
    return {
        _setLoadingVisible: (value) => dispatch(setLoadingVisible(value)),
        _getDriverList: (value) => dispatch(getDriverList(value)),
        _getDriverDelivered: (value) => dispatch(getDriverDelivered(value)),
    };
};

const sortByDate = (b, a) => {
    return new Date(b.date) - new Date(a.date);
}

const ListView = ({orderList, type, showNote, user, showMyOrder = false, onRefresh, loading}) => {
    const {t} = React.useContext(LocalizationContext);
    const [selectItem, setSelectItem] = useState([]);
    const {commonStyles} = driverStyle();

    orderList.sort(sortByDate)

    const itemBackground = item => {
        let date = item.date;
        if (isAddItem(item.id)) {
            return {backgroundColor: Colors.activeBg}
        } else if (type === 'return_order') {
            const today = moment(new Date()).format('YYYY-MM-DD'),
                tomorrow = moment(new Date()).add(1, 'days').format('YYYY-MM-DD')

            if (today === moment(new Date(date)).format('YYYY-MM-DD')) {
                return {backgroundColor: '#9eb3d5'}
            } else if (tomorrow === moment(new Date(date)).format('YYYY-MM-DD')) {
                return {backgroundColor: '#6e84a9'}
            } else if (new Date(tomorrow) > new Date(date)) {
                return {backgroundColor: '#ffd6d6'}
            } else {
                return {backgroundColor: '#537da0'}
            }
        }
    }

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

        return (type === 'pick_up' || type === 'return_order' || type === 'both') &&
        item.shippingCode === 'LEVBYTE' ? Colors.red : Colors.black;
    }

    const borderItem = (driverAssignId) => {
        if (!showMyOrder && (type === 'pick_up' || type === 'return_order' || type === 'both')) {
            if (driverAssignId === user.id) {
                return {borderLeftWidth: 5, borderColor: Colors.green}
            } else if (driverAssignId !== null && driverAssignId !== user.id) {
                return {borderLeftWidth: 5, borderColor: Colors.yellow}
            } else {
                return {borderLeftWidth: 5, borderColor: Colors.text}
            }
        }

        return {};
    }

    const addItem = (id) => {
        let index = selectItem.findIndex((item) => item === id);
        if (index === -1) {
            setSelectItem([...selectItem, id]);
        } else {
            let _selectItem = selectItem;
            _selectItem.splice(index, 1);
            setSelectItem([..._selectItem]);
        }
    };
    const isAddItem = (id) => selectItem.includes(id);

    const _onRefresh = useCallback(() => {
        onRefresh();
    }, []);

    return (
        <FlatList
            data={orderList}
            ListEmptyComponent={
                <View style={commonStyles.mh20}>
                    <Text style={commonStyles.noResult}>{t('common.no_orders')}</Text>
                </View>
            }
            refreshControl={
                <RefreshControl refreshing={loading} onRefresh={_onRefresh} />
            }
            keyExtractor={(item) => item.id.toString()}
            renderItem={({item}) => {
                return (
                        <TouchableOpacity
                            key={item.id}
                            onPress={() => {
                                if (type === 'pick_up' ||
                                    (type === 'both' && item.status === 2)) {
                                    NavigationService.navigate('DriverPickScreen', {
                                        order: item,
                                        orderList,
                                    });
                                }
                                if (type === 'deliver') {
                                    NavigationService.navigate('DriverDeliverScreen', {
                                        order: item,
                                    });
                                }
                                if (type === 'return_order' ||
                                    (type === 'both' && item.type === 2 && item.status !== 3)) {
                                    NavigationService.navigate('DriverDeliverScreen', {
                                        order: item,
                                    });
                                }
                                if (type === 'delivered') {
                                    NavigationService.navigate('DriverDeliverScreen', {
                                        order: item,
                                    });
                                }
                            }}
                        >
                            <View
                                style={[commonStyles.itemRow, itemBackground(item), borderItem(item.driver_assign_id)]}>
                                <View style={[commonStyles.itemIcon, itemBackground(item)]}>
                                    {type === 'pick_up' && (
                                        <AntDesign name='pluscircle' size={24} color={Colors.green}/>
                                    )}
                                    {type === 'deliver' && (
                                        <Feather name='truck' size={24} color={Colors.darkGray}/>
                                    )}

                                    {type === 'delivered' && item.type !== 2 ? (
                                        <Feather name='package' size={24} color={Colors.darkGray}/>
                                    ) : type === 'delivered' && item.type === 2 ? <MaterialCommunityIcons
                                        name='keyboard-return'
                                        size={24}
                                        color={Colors.darkGray}
                                    /> : null}

                                    {type === 'return_order' && (
                                        <MaterialCommunityIcons
                                            name='keyboard-return'
                                            size={24}
                                            color={Colors.darkGray}
                                            style={itemBackground(item)}
                                        />
                                    )}
                                    {type === 'both' && item.status === 2 ? (
                                        <AntDesign name='pluscircle' size={24} color={Colors.green}/>
                                    ) : type === 'both' && item.type === 2 && item.status !== 3 ? (
                                        <MaterialCommunityIcons
                                            name='keyboard-return'
                                            size={24}
                                            color={Colors.darkGray}
                                        />
                                    ) : null}
                                </View>

                                <View style={commonStyles.itemIdWrapper}>
                                    {((item.note && item.note !== '') || (item.customer_message && item.customer_message !== '')) && (
                                        <MaterialIcons name="email" size={24} color="#F7C643"/>
                                    )}
                                    <Text style={commonStyles.itemId}>#{item.fake_id || item.id}</Text>
                                </View>

                                <View style={commonStyles.itemListData}>
                                    <Text style={commonStyles.itemListName}>{item.address}</Text>
                                    {(item.object.zip.length > 0 && item.object.city.length > 0) &&
                                        <Text style={commonStyles.itemListCustomerAddress}>
                                            {`${item.object.zip} - ${item.city}`}
                                        </Text>
                                    }
                                    {(item.object.zip.length == 0 && item.object.city.length > 0) &&
                                        <Text style={commonStyles.itemListCustomerAddress}>
                                            {`${item.object.city} - ${item.time}`}
                                        </Text>
                                    }
                                    {(item.object.zip.length > 0 && item.object.city.length == 0) &&
                                        <Text style={commonStyles.itemListCustomerAddress}>
                                            {item.object.zip}
                                        </Text>
                                    }
                                    {item.shipping_name.length > 0 &&
                                        <Text style={{
                                            ...commonStyles.itemListCustomerAddress,
                                            color: getColorAddress(item)
                                        }}>
                                            {`${item.shipping_name} - ${item.time}`}
                                        </Text>
                                    }
                                    <Text style={commonStyles.itemListCustomerAddress}>
                                        {`${item.object.name}`}
                                    </Text>
                                    <Text style={commonStyles.itemListCustomerAddress}>
                                        {item.contact_name}
                                    </Text>
                                </View>
                                {type === 'return_order' ?
                                    <View
                                        style={{
                                            ...commonStyles.itemPositionsWrapper,
                                            backgroundColor: getStatusColor(item.status),
                                        }}
                                    >
                                        <Text style={commonStyles.itemPositions}>{item.positions}</Text>
                                    </View>
                                    :
                                    <View
                                        style={{
                                            ...commonStyles.itemPositionsWrapper,
                                            backgroundColor: getStatusColor(item.status),
                                        }}
                                    >
                                        <Text style={commonStyles.itemPositions}>{item.number_of_packages}</Text>
                                    </View>
                                }
                            </View>
                        </TouchableOpacity>
                );
            }}
        />
    );
};

ListView.propTypes = {
    orderList: PropTypes.array,
    _setLoadingVisible: PropTypes.func,
    onRefresh: PropTypes.func,
    type: PropTypes.string,
    loading: PropTypes.bool,
    showNote: PropTypes.bool,
    showMyOrder: PropTypes.bool,
    user: PropTypes.object,
};

export default connect(null, mapDispatchToProps)(ListView);
