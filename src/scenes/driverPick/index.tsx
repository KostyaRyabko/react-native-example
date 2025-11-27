import React, { useEffect, useRef, useState } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import {View, Text, TouchableOpacity, SafeAreaView, Image} from 'react-native';
import { FontAwesome, Entypo } from '@expo/vector-icons';
import * as Linking from 'expo-linking';
import LocalizationContext from '../../context/LocalizationContext';

import {modalStyle} from './style';
import { Colors, useCommonStyle } from '../../styles';

import { setLoadingVisible } from '../../actions/common';
import { getOrderInfo } from '../../actions/order';
import { driverPick, setOrderPickedModalVisible } from '../../actions/driver';

import Button from '../../components/Button';
import OrderPickedModal from '../../components/OrderPickedModal';
import { ScrollView } from 'react-native-gesture-handler';
// import Swipeable from 'react-native-swipeable';

const mapStateToProps = (state) => {
  return {
    loadingVisible: state.common.loadingVisible,
    curOrderInfo: state.order.curOrderInfo,
    orderPikedModalVisible: state.driver.orderPikedModalVisible,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    _setLoadingVisible: (value) => dispatch(setLoadingVisible(value)),
    _getOrderInfo: (value) => dispatch(getOrderInfo(value)),
    _driverPick: (value) => dispatch(driverPick(value)),
    _setOrderPickedModalVisible: (value) =>
      dispatch(setOrderPickedModalVisible(value)),
  };
};

const DriverPickScreen = ({
  navigation,
  route,
  _getOrderInfo,
  curOrderInfo,
  loadingVisible,
  _driverPick,
  orderPikedModalVisible,
  _setOrderPickedModalVisible,
}) => {
  const {common} = useCommonStyle();
  const {modalStyles} = modalStyle();
  const { t, locale } = React.useContext(LocalizationContext);
  const isMountedRef = useRef(null);
  const [orderList, setOrderList] = useState([]);
  const [selectTool, setSelectTool] = useState([]);
  const [selectMaterial, setSelectMaterial] = useState([]);
  const [selectLoan, setSelectLoan] = useState([]);
  const [order, setOrder] = useState({
    id: null,
    date: null,
    object: {
      code: null,
      name: null,
    },
    items: {
      loan: [],
      material: [],
      tool: [],
      clothes: [],
    },
    seller: {
      name: null,
      email: null,
      phone: null,
    },
    note: null,
    customer_message: null,
    status: null,
    positions: null,
    city: null,
    zip: null,
    address: null,
    contact_name: null,
    contact_email: null,
    contact_phone: null,
    secondary_name: null,
    secondary_phone: null,
    number_of_packages: null,
    time: null,
    created_at: null
  });

  useEffect(() => {
    isMountedRef.current = true;
    if (isMountedRef.current) {
      if (route.params && route.params.order) {
        getInfo(route.params.order);
      }
      if (route.params && route.params.orderList) {
        setOrderList(route.params.orderList);
      }
    }
    return () => {
      isMountedRef.current = false;
    };
  }, [route]);

  useEffect(() => {
    isMountedRef.current = true;
    if (isMountedRef.current) {
      setOrder(curOrderInfo);
    }
    return () => {
      isMountedRef.current = false;
    };
  }, [curOrderInfo]);

  const pickOrder = () => {
    const formData = new FormData();
    formData.append('id', order.id);
    _driverPick(formData);
  };

  const getInfo = (order) => {
    const formData = new FormData();
    formData.append('id', order.id);
    _getOrderInfo(formData);
  };

  const getItemTitle = (item, type) => {
    if (type === 'tool') {
      return `${item.code} - ${item.name}`;
    }
    return `${item.code} - ${item.name} (${item.amount})`;
  };

  const list = (items, type) =>
    items.map((item, index) => {
      return (
            <View style={{
              ...modalStyles.orderItemWrapper,
              backgroundColor: switchIsAdd(type, item.id) ? Colors.activeBg : Colors.grayBg
            }}>
              <Text style={modalStyles.orderItem}>{getItemTitle(item, type)}</Text>
              { item.shelfName?.length !== 0 &&
                  <Text style={modalStyles.orderItem}>{t('order.shelf')} : {item.shelfName}</Text>
              }
              { item?.shelf2Name?.length !== '' && item?.shelf2Name?.length !== null && item?.shelf2Name?.length !== undefined && item?.shelf2Name?.length !== 0 &&
                  <Text style={modalStyles.orderItem}>{t('order.shelf')} #2: {item?.shelf2Name}</Text>
              }
            </View>
      );
    });

  const nextOrder = () => {
    let nextOrders = orderList.filter((item) => {
      return item.id !== order.id;
    });
    if (nextOrders.length > 0) {
      _setOrderPickedModalVisible(false);
      navigation.navigate('DriverPickScreen', {
        order: nextOrders[0],
        orderList: nextOrders,
      });
    } else {
      _setOrderPickedModalVisible(false);
      navigation.navigate('DriverScreen');
    }
  };

  const switchAdd = (type, id) => {
    switch (type) {
      case 'tool':
        addTool(id);
        break;
      case 'material':
        addMaterial(id);
        break;
      case 'loan':
        addLoan(id);
        break;
      default:
        break;
    }
  };
  const switchIsAdd = (type, id) => {
    switch (type) {
      case 'tool':
        return selectTool.findIndex((item) => item === id) !== -1;
      case 'material':
        return selectMaterial.findIndex((item) => item === id) !== -1;
      case 'loan':
        return selectLoan.findIndex((item) => item === id) !== -1;
      default:
        break;
    }
  };
  const addMaterial = (id) => {
    let index = selectMaterial.findIndex((item) => item === id);
    if (index === -1) {
      setSelectMaterial([...selectMaterial, id]);
    } else {
      let _selectMaterial = selectMaterial;
      _selectMaterial.splice(index, 1);
      setSelectMaterial([..._selectMaterial]);
    }
  };
  const addLoan = (id) => {
    let index = selectLoan.findIndex((item) => item === id);
    if (index === -1) {
      setSelectLoan([...selectLoan, id]);
    } else {
      let _selectLoan = selectLoan;
      _selectLoan.splice(index, 1);
      setSelectMaterial([..._selectLoan]);
    }
  };
  const addTool = (id) => {
    let index = selectTool.findIndex((item) => item === id);
    if (index === -1) {
      setSelectTool([...selectTool, id]);
    } else {
      let _selectTool = selectTool;
      _selectTool.splice(index, 1);
      setSelectTool([..._selectTool]);
    }
  };

  return (
    <SafeAreaView style={modalStyles.container}>
      {order && (
        <View style={common.header}>
          <TouchableOpacity
            style={common.headerBtn}
            onPress={() => navigation.navigate('DriverScreen')}
          >
            <Entypo name='chevron-thin-left' size={34} color={Colors.primary} />
          </TouchableOpacity>
          <Text style={{...common.headerId, left: locale === 'sv' ? 10 : 34}}>
            {t('orders.title')} #{order.fake_id || order.id}
          </Text>
          <View style={common.galleryBlock}>
            <View style={common.itemPositionsWrapper}>
              <Text style={common.itemPositions}>{order.number_of_packages}</Text>
            </View>
            <TouchableOpacity
                style={common.galleryBtn}
                onPress={() => {
                  navigation.navigate('ViewsPhotosScreen', {
                    order
                  });
                }}
            >
              <Image source={require('../../assets/images/galleryIcon.png')} style={{ width: 40, height: 45 }} />
            </TouchableOpacity>
          </View>
        </View>
      )}

      <ScrollView bounces={false}>
        {order && order.object && (
          <View style={modalStyles.containerInner}>
            {order && order.object && (
              <View>
                <View style={modalStyles.headerBar}>
                  {order?.created_at !== undefined && order?.created_at !== '' && (
                      <View style={{ ...common.infoRow, ...common.withBorder }}>
                        <View style={modalStyles.headerRow}>
                          <Text style={common.objectTitle}>
                            {t('driver.createdOn')}
                          </Text>
                          <Text style={common.date}>{order?.created_at}</Text>
                        </View>
                      </View>
                  )}
                  <View style={{ ...common.infoRow, ...common.withBorder }}>
                    <View style={modalStyles.headerRow}>
                      <Text style={common.objectTitle}>
                        {order.address}, {order.city}
                      </Text>
                      <Text style={common.date}>{order.date}</Text>
                    </View>
                  </View>
                  {order?.time !== undefined && order.time !== '' && (
                      <View style={{...common.infoRow, ...common.withBorder}}>
                        <View style={modalStyles.headerRow}>
                          <Text style={common.objectTitle}>
                            {t('driver.deliveryTime')}:
                          </Text>
                          <Text style={common.date}>{order.time}</Text>
                        </View>
                      </View>
                  )}
                </View>

                <View style={{ ...common.infoRow, ...common.withBorder }}>
                  <View style={modalStyles.contactData}>
                    <Text style={modalStyles.contactPerson}>
                      {order.contact_name}
                    </Text>
                    <TouchableOpacity
                      onPress={() => {
                        const phoneNumber = order.contact_phone.replace(/[\s-]/g, '');
                        Linking.openURL(`tel:${phoneNumber}`);
                      }}
                    >
                      <Text style={modalStyles.contactPhone}>
                        {order.contact_phone}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>

                {order.secondary_name || order.secondary_phone ? (
                    <View style={{ ...common.infoRow, ...common.withBorder }}>
                      <View style={modalStyles.contactData}>
                        <Text style={modalStyles.contactPerson}>
                          {order?.secondary_name}
                        </Text>
                        <TouchableOpacity
                            onPress={() => {
                              const phoneNumber = order.secondary_phone.replace(/[\s-]/g, '');
                              Linking.openURL(`tel:${phoneNumber}`);
                            }}
                        >
                          <Text style={modalStyles.contactPhone}>
                            {order?.secondary_phone}
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                ) : null}

                {order.seller && (
                    <View style={{...common.infoRowList, width: '100%'}}>
                      <Text style={modalStyles.subTitle}>{t('tabs.seller')}</Text>
                      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                        <Text style={modalStyles.orderItem}>{order.seller.name}</Text>
                        <TouchableOpacity
                            onPress={() => {
                              const phoneNumber = order.seller.phone.replace(/[\s-]/g, '');
                              Linking.openURL(`tel:${phoneNumber}`);
                            }}
                        >
                          <Text style={modalStyles.contactPhone}>
                            {order?.seller.phone}
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                )}

                {order.items.tool && order.items.tool?.length > 0 && (
                  <View style={common.infoRowList}>
                    <View style={modalStyles.orderPosition}>
                      <Text style={modalStyles.subTitle}>{t('common.tool')}</Text>
                      {list(order.items.tool, 'tool')}
                    </View>
                  </View>
                )}

                {order.items.material?.length > 0 && (
                  <View style={common.infoRowList}>
                    <View style={modalStyles.orderPosition}>
                      <Text style={modalStyles.subTitle}>
                        {t('common.material')}
                      </Text>
                      {list(order.items.material, 'material')}
                    </View>
                  </View>
                )}

                {order.items?.clothes?.length > 0 && (
                    <View style={common.infoRowList}>
                      <View style={modalStyles.orderPosition}>
                        <Text style={modalStyles.subTitle}>
                          {t('clothes.title')}
                        </Text>
                        {list(order.items.clothes, 'material')}
                      </View>
                    </View>
                )}

                {order.items.loan?.length > 0 && (
                  <View style={common.infoRowList}>
                    <View style={modalStyles.orderPosition}>
                      <Text style={modalStyles.subTitle}>{t('common.loan')}</Text>
                      {list(order.items.loan, 'loan')}
                    </View>
                  </View>
                )}

                {order.note !== '' && (
                  <View>
                    <Text style={modalStyles.subTitle}>{t('driver.note')}</Text>
                    <View style={modalStyles.descWrapper}>
                      <Text style={modalStyles.desc}>{order.note}</Text>
                    </View>
                  </View>
                )}

                {order.customer_message ? (
                  <View>
                    <Text style={modalStyles.subTitle}>{t('driver.customer_note')}</Text>
                    <View style={modalStyles.descWrapper}>
                      <Text style={modalStyles.desc}>{order?.customer_message}</Text>
                    </View>
                  </View>
                ) : null}
              </View>
            )}

            <Button
              small
              style={modalStyles.button}
              disabled={loadingVisible || !order || order.id === null}
              text={t('driver_pick.confirm_pick_up')}
              onPress={() => {
                pickOrder();
              }}
            />
            <Button
                small
                style={{ ...modalStyles.button, marginTop: 0 }}
                disabled={loadingVisible || !order || order.id === null}
                text={t('common.showHistory')}
                onPress={() => navigation.navigate('OrderHistoryScreen', {
                  orderId: order.id,
                })}
            />
          </View>
        )}
      </ScrollView>

      <OrderPickedModal
        visible={orderPikedModalVisible}
        loading={loadingVisible}
        onCloseClick={() => {
          _setOrderPickedModalVisible(false);
          navigation.navigate('DriverScreen');
        }}
        onNextClick={() => {
          nextOrder();
        }}
      />
    </SafeAreaView>
  );
};

DriverPickScreen.propTypes = {
  navigation: PropTypes.object.isRequired,
  route: PropTypes.object.isRequired,
  _setLoadingVisible: PropTypes.func,
  _getOrderInfo: PropTypes.func,
  _driverPick: PropTypes.func,
  curOrderInfo: PropTypes.object,
  loadingVisible: PropTypes.bool,
};

export default connect(mapStateToProps, mapDispatchToProps)(DriverPickScreen);
