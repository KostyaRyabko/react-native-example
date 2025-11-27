import React, { useState, useRef, useEffect, useCallback } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { View, Text, FlatList, RefreshControl } from 'react-native';

import Tabs from '../../../components/Tabs.component';

import { setLoadingVisible } from '../../../actions/common';
import * as NavigationService from '../../../services/NavigationService';

import LocalizationContext from '../../../context/LocalizationContext';
import {useStyle} from '../style';
import OrderListItem from '../../../components/OrderListItem.component';
import { getOrdersDelivered } from '../../../actions/order';
import { getDeliveredOrders } from '../../../selectors';

const mapDispatchToProps = (dispatch) => {
  return {
    _setLoadingVisible: (value) => dispatch(setLoadingVisible(value)),
    _getOrdersDelivered: (value) => dispatch(getOrdersDelivered(value)),
  };
};

const mapStateToProps = (state) => {
  return {
    deliveredOrders: getDeliveredOrders(state),
  };
};

const ListView = ({
  orderList,
  onRefresh,
  _setLoadingVisible,
  _getOrdersDelivered,
  deliveredOrders,
}) => {
  const {styles} = useStyle();
  const { t } = React.useContext(LocalizationContext);
  const isMountedRef = useRef(null);

  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState('new');
  const [refreshing, setRefreshing] = useState(false);

  const tabs = [
    {
      title: 'seller.all',
      value: 'all',
    },
    {
      title: 'seller.new',
      value: 'new',
    },
    {
      title: 'seller.stock',
      value: 'stock',
    },
    {
      title: 'seller.on_way',
      value: 'on_way',
    },
    {
      title: 'orders.delivered',
      value: 'delivered',
    },
  ];

  const _onRefresh = useCallback(() => {
    setRefreshing(true);
    onRefresh();
  }, []);

  useEffect(() => {
    isMountedRef.current = true;

    if (isMountedRef.current) {
      _setLoadingVisible(true);

      if (activeTab !== 'delivered') {
        let _orders = orderList.filter((item) => {
          if (activeTab === 'all') return true;

          if (activeTab === 'new' && item.status === 0) return true;

          if (activeTab === 'stock' && (item.status === 1 || item.status === 2))
            return true;

          return activeTab === 'on_way' && item.status === 3;
        });

        setOrders(_orders);
      } else {
        _getOrdersDelivered();
      }

      _setLoadingVisible(false);
      setRefreshing(false);
    }

    return () => (isMountedRef.current = false);
  }, [orderList, activeTab]);

  return (
    <View style={styles.contentWrapper}>
      <Tabs
        tabs={tabs}
        activeTab={activeTab}
        onSelect={(value) => {
          if (activeTab !== value) {
            _setLoadingVisible(true);
          }
          setActiveTab(value);
        }}
      />

      <FlatList
        data={activeTab === 'delivered' ? deliveredOrders : orders}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={_onRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.mh20}>
            <Text style={styles.noResult}>{t('common.no_orders')}</Text>
          </View>
        }
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <OrderListItem
            item={item}
            onPress={() => {
              NavigationService.navigate('SellerOrderItemScreen', {
                order: item,
              });
            }}
          />
        )}
      />
    </View>
  );
};

ListView.propTypes = {
  orderList: PropTypes.array,
  onRefresh: PropTypes.func,
  _setLoadingVisible: PropTypes.func,
  _getOrdersDelivered: PropTypes.func,
};

export default connect(mapStateToProps, mapDispatchToProps)(ListView);
