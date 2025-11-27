import React, { useEffect, useRef, useState } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import {
  View,
  Text,
  TouchableOpacity,
  SafeAreaView,
  Modal,
  TouchableWithoutFeedback, Image,
} from 'react-native';
import {Entypo, FontAwesome} from '@expo/vector-icons';
import * as Linking from 'expo-linking';
import { ScrollView } from 'react-native-gesture-handler';
// import Swipeable from 'react-native-swipeable';

import LocalizationContext from '../../context/LocalizationContext';
import {modalStyle} from '../driverPick/style';

import { getStatusColor } from '../../utils';
import {useStyle} from './style';
import {driverStyle} from '../driver/style';
import { Colors, useCommonStyle } from '../../styles';

import { setLoadingVisible } from '../../actions/common';
import { getOrderInfo } from '../../actions/order';
import {driverCancel, driverPick, driverUnpick, returnToReady} from '../../actions/driver';
import { searchStocks } from "../../actions/search";

import Button from '../../components/Button';

const mapStateToProps = (state) => {
  return {
    loadingVisible: state.common.loadingVisible,
    curOrderInfo: state.order.curOrderInfo,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    _setLoadingVisible: (value) => dispatch(setLoadingVisible(value)),
    _getOrderInfo: (value) => dispatch(getOrderInfo(value)),
    _driverCancel: (value) => dispatch(driverCancel(value)),
    _searchStocks: (value) => dispatch(searchStocks(value)),
    _driverPick: (value) => dispatch(driverPick(value)),
    _driverUnpick: (value) => dispatch(driverUnpick(value)),
    _returnToReady: (value) => dispatch(returnToReady(value)),
  };
};

const DriverDeliverScreen = ({
  navigation,
  route,
  _getOrderInfo,
  curOrderInfo,
  loadingVisible,
  _searchStocks,
  _driverCancel,
  _driverPick,
  _driverUnpick,
  _returnToReady,
}) => {
  const { t, locale } = React.useContext(LocalizationContext);
  const { commonStyles } = driverStyle();
  const {common} = useCommonStyle();
  const {modalStyles} = modalStyle();
  const isMountedRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [typeModal, setTypeModal] = useState('');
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
    },
    customer: {
      name: null,
    },
    seller: {
      name: null,
      email: null,
      phone: null,
    },
    note: null,
    customer_message: null,
    status: null,
    type: null,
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
  const { styleOrder } = useStyle();

  useEffect(() => {
    isMountedRef.current = true;
    if (isMountedRef.current) {
      if (route.params && route.params.order) {
        getInfo(route.params.order);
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
      console.log(curOrderInfo?.items?.material);
    }
    return () => {
      isMountedRef.current = false;
    };
  }, [curOrderInfo]);

  const onChangeOpenModal = (isOpen, type) => {
    setTypeModal(type);
    setOpen(isOpen);
  };

  const confirmActionModal = () => {
    if(typeModal === 'confirmDelivery' && order.status === 3) confirmDelivery();
    else if(typeModal === 'confirmDelivery' && order.status !== 3) confirmPickUp();
    else if(typeModal === 'returnToReady' && order.status === 3) returnToReadyOrder();
    else cancelDelivery();
  };

  const confirmDelivery = () => {
    if (order.status === 3 && order.type === 2) {
      getObjectsList();
      navigation.navigate('DriverDeliveryReturnScreen', {
        order,
      });
    } else {
      navigation.navigate('ConfirmDeliveryScreen', {
        order,
      });
    }
  };

  const confirmPickUp = () => {
    const formData = new FormData();
    formData.append('id', order.id);
    _driverPick(formData);
    navigation.navigate('DriverScreen');
  }

  const unpick = () => {
    const formData = new FormData();
    formData.append('id', order.id);
    _driverUnpick(formData);
  }

  const cancelDelivery = (): void => {
    const formData = new FormData();
    formData.append('id', order.id);
    _driverCancel(formData);
  };

  const returnToReadyOrder = (): void => {
    const formData = new FormData();
    formData.append('id', order.id);
    _returnToReady(formData);
  };

  const getObjectsList = () => {
    const formData = new FormData();
    formData.append('type', order?.type);
    formData.append('id', order.id);
    _searchStocks(formData);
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

  const list = (items, type) => {
    return items.map((item, index) => (
          <View style={{
            ...styleOrder.orderItemWrapper,
            backgroundColor: switchIsAdd(type, item.id) ? Colors.activeBg : Colors.grayBg,
          }} key={'item_' + item.id}>
            <Text style={styleOrder.orderItem}>{getItemTitle(item, type)}</Text>
            { item.shelfName.length !== 0 &&
                <Text style={styleOrder.orderItem}>{t('order.shelf')} : {item.shelfName}</Text>
            }
            { item?.shelf2Name?.length !== '' && item?.shelf2Name?.length !== null && item?.shelf2Name?.length !== undefined && item?.shelf2Name?.length !== 0 &&
                <Text style={styleOrder.orderItem}>{t('order.shelf')} #2: {item?.shelf2Name}</Text>
            }
          </View>
    ));
  };

  const modalText = () => {
    if (typeModal === 'confirmDelivery') {
      if (order.status === 3 && order.type === 2 || order.type === 1) return t('driver_pick.modal_confirm_delivery');
      if (order.status === 1 && order.type === 2) return t('driver_pick.modal_confirm_pickup');
    } else if (typeModal === 'cancelDelivery') {
      if (order.status === 3 && order.type === 2) return t('driver_pick.modal_confirm_cancelated_pickup');
      if (order.status === 1 && order.type === 2) return t('driver_pick.modal_confirm_cancelated_return');
    } else if (typeModal === 'returnToReady') {
      if (order.status === 3) return t('driver_pick.modal_confirm_return_to_ready');
    }

    return t('driver_pick.modal_confirm');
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
    <>
      <Modal visible={open} transparent>
        <View style={modalStyles.modalWrapper}>
          <View style={modalStyles.modalContent}>
            <Text
              style={{
                ...modalStyles.headerTitle,
                textAlign: 'center',
                fontSize: 16,
              }}
            >
              {modalText()}?
            </Text>
            <View style={modalStyles.buttonsWrapper}>
              <Button
                small
                style={{ ...modalStyles.button, width: 100 }}
                text={t('driver_pick.confirm')}
                onPress={() => {
                  confirmActionModal();
                  setOpen(false);
                }}
              />

              <Button
                small
                style={{ ...modalStyles.button, width: 100 }}
                text={t('common.cancel')}
                onPress={() => setOpen(false)}
              />
            </View>
          </View>
        </View>
      </Modal>
      <SafeAreaView style={styleOrder.container}>
        {order && (
          <View style={styleOrder.headerNav}>
            <TouchableOpacity
              style={styleOrder.headerBtn}
              onPress={() => navigation.navigate('DriverScreen')}
            >
              <Entypo
                name='chevron-thin-left'
                size={34}
                color={Colors.primary}
              />
            </TouchableOpacity>
            <Text style={{...common.headerId, left: locale === 'sv' ? 10 : 34}}>
              {t('orders.title')} #{order.fake_id || order.id}
            </Text>
            <View style={common.galleryBlock}>
              <View
                  style={{
                    ...commonStyles.itemPositionsWrapper,
                    backgroundColor: getStatusColor(order.status)
                  }}
              >
                <Text style={commonStyles.itemPositions}>{order.number_of_packages}</Text>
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
          <View style={styleOrder.containerInner}>
            {order && (
              <View>
                <View style={styleOrder.headerBar}>
                  {order?.created_at !== undefined && order?.created_at && (
                      <View style={{...common.infoRow, ...common.withBorder}}>
                        <View style={styleOrder.headerRow}>
                          <Text style={common.objectTitle}>
                            {t('driver.createdOn')}
                          </Text>
                          <Text style={common.date}>{order?.created_at}</Text>
                        </View>
                      </View>
                  )}
                  <View style={{ ...styleOrder.infoRow, ...styleOrder.withBorder }}>
                    <View style={styleOrder.headerRow}>
                      <TouchableWithoutFeedback onPress={() => {
                        const address = order.address + ' ' + order.city;
                        const encodeUrl = address.split(' ').join('+');
                        Linking.openURL('https://www.google.com/maps/search/?api=1&query=' + encodeUrl);
                      }}>
                        <Text style={styleOrder.objectTitle}>
                          {order.address}, {order.city}
                        </Text>
                      </TouchableWithoutFeedback>
                      <Text style={styleOrder.date}>{order.date}</Text>
                    </View>
                  </View>
                  {order?.time !== undefined && order.time !== '' && (
                      <View style={{...common.infoRow, ...common.withBorder}}>
                        <View style={styleOrder.headerRow}>
                          <Text style={common.objectTitle}>
                            {t('driver.deliveryTime')}:
                          </Text>
                          <Text style={common.date}>{order.time}</Text>
                        </View>
                      </View>
                  )}
                </View>

                {order?.customer?.name && (
                    <View style={{ ...styleOrder.infoRow, ...styleOrder.withBorder }}>
                      <View style={styleOrder.contactData}>
                        <Text style={styleOrder.contactPerson}>
                          {order.customer.name}
                        </Text>
                      </View>
                    </View>
                )}
                <View style={{ ...styleOrder.infoRow, ...styleOrder.withBorder }}>
                  <View style={styleOrder.contactData}>
                    <Text style={styleOrder.contactPerson}>
                      {order.contact_name}
                    </Text>
                    <TouchableOpacity
                      onPress={() => {
                        const phoneNumber = order.contact_phone.replace(/[\s-]/g, '');
                        Linking.openURL(`tel:${phoneNumber}`);
                      }}
                    >
                      <Text style={styleOrder.contactPhone}>
                        {order.contact_phone}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
                {order.secondary_name || order.secondary_phone ? (
                    <View style={{ ...styleOrder.infoRow, ...styleOrder.withBorder }}>
                      <View style={styleOrder.contactData}>
                        <Text style={styleOrder.contactPerson}>
                          {order?.secondary_name}
                        </Text>
                        <TouchableOpacity
                            onPress={() => {
                              const phoneNumber = order.secondary_phone.replace(/[\s-]/g, '');
                              Linking.openURL(`tel:${phoneNumber}`);
                            }}
                        >
                          <Text style={styleOrder.contactPhone}>
                            {order?.secondary_phone}
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                ) : null}
                {order.seller && (
                    <View style={{...styleOrder.infoRowList, width: '100%'}}>
                      <Text style={styleOrder.subTitle}>{t('tabs.seller')}</Text>
                      <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                        <Text style={styleOrder.orderItem}>{order.seller.name}</Text>
                        <TouchableOpacity
                            onPress={() => {
                              const phoneNumber = order.seller.phone.replace(/[\s-]/g, '');
                              Linking.openURL(`tel:${phoneNumber}`);
                            }}
                        >
                          <Text style={styleOrder.contactPhone}>
                            {order?.seller.phone}
                          </Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                )}

                {order?.items?.tool?.length > 0 && (
                  <View style={styleOrder.infoRowList}>
                    <View style={styleOrder.orderPosition}>
                      <Text style={styleOrder.subTitle}>{t('common.tool')}</Text>
                      {list(order.items.tool, 'tool')}
                    </View>
                  </View>
                )}

                {order?.items?.material?.length > 0 && (
                  <View style={styleOrder.infoRowList}>
                    <View style={styleOrder.orderPosition}>
                      <Text style={styleOrder.subTitle}>
                        {t('common.material')}
                      </Text>
                      {list(order.items.material, 'material')}
                    </View>
                  </View>
                )}

                {order?.items?.loan?.length > 0 && (
                  <View style={styleOrder.infoRowList}>
                    <View style={styleOrder.orderPosition}>
                      <Text style={styleOrder.subTitle}>{t('common.loan')}</Text>
                      {list(order.items.loan, 'loan')}
                    </View>
                  </View>
                )}

                {order.note !== '' && (
                  <View>
                    <Text style={styleOrder.subTitle}>{t('driver.note')}</Text>
                    <View style={styleOrder.descWrapper}>
                      <Text style={styleOrder.desc}>{order.note}</Text>
                    </View>
                  </View>
                )}

                {order?.customer_message ? (
                  <View>
                    <Text style={styleOrder.subTitle}>{t('driver.customer_note')}</Text>
                    <View style={styleOrder.descWrapper}>
                      <Text style={styleOrder.desc}>{order?.customer_message}</Text>
                    </View>
                  </View>
                ) : null}
              </View>
            )}

            {/* @ts-ignore */}
            {(order?.type === 1 ||
              order?.type === 2) &&
            (order?.status !== 4 &&
                order?.status !== 6 &&
                order?.status !== 7) ? (
              <Button
                small
                style={styleOrder.button}
                disabled={loadingVisible || !order || order.id === null}
                text={
                    order.type === 2 && order.status !== 3 ?
                        t('driver_pick.pick_up') :
                    order?.status !== 3 ?
                      t('driver_pick.confirm_pick_up')
                      : t('driver_pick.confirm_delivery')}
                onPress={() => {
                  if(order.type === 2 && order.status !== 3) {
                    navigation.navigate('DriverPickReturnScreen', {
                      order,
                    });
                  } else onChangeOpenModal(true, 'confirmDelivery');
                }}
              />
            ) : null}
            {/* @ts-ignore */}
            {(order?.status === 1 ||
                order?.status === 3) &&
            order?.type === 2 ? (
                <Button
                    small
                    style={{ ...styleOrder.button, marginTop: 0 }}
                    disabled={loadingVisible || !order || order.id === null}
                    text={t('driver.change_return_date')}
                    onPress={() => navigation.navigate('ChangeDateDriverScreen', {
                      order: order,
                    })}
                />
            ) : null}
            {/* @ts-ignore */}
            {(order?.type === 2 && order?.status !== 4 && order?.status !== 6 && order?.status !== 7) && (
                <Button
                small
                style={{
                  ...styleOrder.button,
                  marginTop: 0,
                  backgroundColor: '#D93025'
                }}
                text={t('order.delete')}
                onPress={() => onChangeOpenModal(true, 'cancelDelivery')}
            />
            )}
            {/* @ts-ignore */}
            {order?.status === 3 && (
                <Button
                small
                style={{
                  ...styleOrder.button,
                  marginTop: 0,
                  backgroundColor: '#D93025'
                }}
                text={t('order.cancelOrder')}
                onPress={() => onChangeOpenModal(true, 'cancelDelivery')}
            />
            )}
            <Button
                small
                style={{ ...styleOrder.button, marginTop: 0 }}
                disabled={loadingVisible || !order || order.id === null}
                text={t('common.showHistory')}
                onPress={() => navigation.navigate('OrderHistoryScreen', {
                  orderId: order.id,
                })}
            />
            {(order?.status !== 1 && order?.status !== 4 && order?.status !== 6 && order?.status !== 7) && (
                <Button
                    small
                    style={{ ...styleOrder.button, marginTop: 0 }}
                    disabled={loadingVisible || !order || order.id === null}
                    text={t('driver.backToReady')}
                    onPress={unpick}
                />
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    </>
  );
};

DriverDeliverScreen.propTypes = {
  navigation: PropTypes.object.isRequired,
  route: PropTypes.object.isRequired,
  _setLoadingVisible: PropTypes.func,
  _getOrderInfo: PropTypes.func,
  _driverCancel: PropTypes.func,
  _searchStocks: PropTypes.func,
  _driverPick: PropTypes.func,
  _driverUnpick: PropTypes.func,
  _returnToReady: PropTypes.func,
  curOrderInfo: PropTypes.object,
  loadingVisible: PropTypes.bool,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(DriverDeliverScreen);
