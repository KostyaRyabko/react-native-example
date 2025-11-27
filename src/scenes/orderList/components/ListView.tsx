import React, {useState, useRef, useEffect, useCallback} from 'react';
import PropTypes from 'prop-types';
import {connect} from 'react-redux';
import {View, Text, FlatList, RefreshControl} from 'react-native';

import * as NavigationService from '../../../services/NavigationService';
import {setLoadingVisible} from '../../../actions/common';
import OrderListItem from '../../../components/OrderListItem.component';
import Tabs from '../../../components/TabsOrder.component';
import {getOrderList, getOrdersDelivered} from '../../../actions/order';
import {getDeliveredOrders} from '../../../selectors';

import LocalizationContext from '../../../context/LocalizationContext';
import {orderListStyle} from '../style';

const mapDispatchToProps = (dispatch) => {
    return {
        _setLoadingVisible: (value) => dispatch(setLoadingVisible(value)),
        _getOrdersDelivered: (value) => dispatch(getOrdersDelivered(value)),
        _getOrderList: (value) => dispatch(getOrderList(value)),
    };
};

const mapStateToProps = (state) => {
    return {
        deliveredOrders: getDeliveredOrders(state),
    };
};

const ListView = ({
                      orderList,
                      _setLoadingVisible,
                      _getOrderList,
                      _getOrdersDelivered,
                      deliveredOrders,
                  }) => {
    const {styles} = orderListStyle();
    const {t} = React.useContext(LocalizationContext);
    const isMountedRef = useRef(null);
    const [loading, setLoading] = useState(false);
    const [orders, setOrders] = useState([]);
    const [shadowTab, setShadowTab] = useState('');
    const [activeTab, setActiveTab] = useState('plock');

    const tabs = [
        {
            title: 'orders.plock',
            value: 'plock',
        },
        {
            title: 'orders.ready',
            value: 'ready',
        },
        {
            title: 'orders.restorder',
            value: 'restorder',
        },
        {
            title: 'orders.return',
            value: 'return',
        },
    ];

    useEffect(() => {
        isMountedRef.current = true;

        if (isMountedRef.current) {
            let _orders = orderList.filter((item) => {
                if (activeTab === 'plock' && item.status === 1 && item.restorder === 0 && item.type !== 2) return true;

                if (activeTab === 'ready' && item.status === 2 && item.restorder === 0 && item.type !== 2) return true;

                if (activeTab === 'return' && item.status === 6 && item.restorder === 0 && item.type === 2) return true;

                if (activeTab === 'restorder' && item.restorder > 0 && item.type !== 2) return true;
                if (item.restorder > 0) setShadowTab('restorder');

                return false;
            });

            setOrders(_orders);

            _setLoadingVisible(false);
            setLoading(false);
        }

        return () => (isMountedRef.current = false);
    }, [orderList, activeTab]);

    const onRefresh = useCallback(async () => {
        setLoading(true);
        try {
            _getOrderList({loading: false});
        } catch (error) {
            console.error(error);
        }
    }, []);

    return (
        <View style={styles.contentWrapper}>
            <Tabs
                tabs={tabs}
                activeTab={activeTab}
                shadowTab={shadowTab}
                onSelect={(value) => {
                    if (activeTab !== value) {
                        _setLoadingVisible(true);
                        setLoading(true);
                    }
                    setActiveTab(value);
                }}
            />

            <FlatList
                data={orders}
                ListEmptyComponent={
                    <View style={styles.mh20}>
                        <Text style={styles.noResult}>{t('common.no_orders')}</Text>
                    </View>
                }
                keyExtractor={(item) => item.id.toString()}
                renderItem={({item}) => (
                    <OrderListItem
                        item={item}
                        onPress={() => {
                            if (item.status === 6) {
                                NavigationService.navigate('OrderReturnScreen', {
                                    order: item,
                                });
                            } else {
                                NavigationService.navigate('OrderItemScreen', {
                                    order: item,
                                });
                            }
                        }}
                    />
                )}
                refreshControl={
                    <RefreshControl refreshing={loading} onRefresh={onRefresh}/>
                }
            />
        </View>
    );
};

ListView.propTypes = {
    orderList: PropTypes.array,
    _setLoadingVisible: PropTypes.func,
    deliveredOrders: PropTypes.array,
    _getOrdersDelivered: PropTypes.func,
    _getOrderList: PropTypes.func,
};

export default connect(mapStateToProps, mapDispatchToProps)(ListView);
