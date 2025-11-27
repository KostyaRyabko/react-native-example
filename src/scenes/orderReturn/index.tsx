import React, {useEffect, useRef, useState} from 'react';
import {connect} from 'react-redux';
import PropTypes from 'prop-types';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  SafeAreaView, TouchableWithoutFeedback, Platform, useWindowDimensions, Image, Modal,
} from 'react-native';
import LocalizationContext from '../../context/LocalizationContext';
import {FontAwesome, Entypo} from '@expo/vector-icons';

import {deliveryStyle} from '../confirmDelivery/style';
import {useStyle} from '../driverDeliver/style';
import {Colors} from '../../styles';

import {setLoadingVisible} from '../../actions/common';
import {deliverReceivedByPersonal} from '../../actions/driver';

import KeyboardAvoidingComponent from '../../components/KeyboardAvoidingComponent';
import Button from '../../components/Button';
import {getOrderInfo} from "../../actions/order";
import TextField from "../../components/TextField";
import GestureRecognizer from "react-native-swipe-gestures";

const mapStateToProps = (state) => {
  return {
    loadingVisible: state.common.loadingVisible,
    curOrderInfo: state.order.curOrderInfo,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    _setLoadingVisible: (value) => dispatch(setLoadingVisible(value)),
    _deliverReceivedByPersonal: (value) => dispatch(deliverReceivedByPersonal(value)),
    _getOrderInfo: (value) => dispatch(getOrderInfo(value)),
  };
};

const OrderReturnScreen = ({
                               navigation,
                               route,
                               _deliverReceivedByPersonal,
                               _getOrderInfo,
                               loadingVisible,
                               _setLoadingVisible,
                               curOrderInfo
                             }) => {
  const {styles, selectStyles, textInputStyles} = deliveryStyle();
  const {t} = React.useContext(LocalizationContext);
  const isMountedRef = useRef(null);
  const {width, height} = useWindowDimensions();
  const [toolItems, setToolItems] = useState([]);
  const [photo, setPhoto] = useState([]);
  const [showPhoto, setShowPhoto] = useState(false);
  const [currentPhoto, setCurrentPhoto] = useState('');
  const [comment, setComment] = useState('');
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
    note: null,
    status: null,
    positions: null,
    city: null,
    zip: null,
    address: null,
    contact_name: null,
    contact_email: null,
    contact_phone: null,
  });
  const { styleOrder } = useStyle();

  useEffect(() => {
    isMountedRef.current = true;
    if (isMountedRef.current) {
      if (route.params && route.params.order) {
        setOrder(route.params.order);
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
    }
    return () => {
      isMountedRef.current = false;
    };
  }, [curOrderInfo]);

  const getInfo = (order) => {
    const formData = new FormData();
    formData.append('id', order.id);
    _getOrderInfo(formData);
  };

  const confirmDelivery = async () => {
    _setLoadingVisible(true);
    const formData = new FormData();
    formData.append('id', order.id);
    formData.append('items', JSON.stringify(toolItems));
    formData.append('comment', comment);
    if (photo && photo.length > 0) {
      photo.forEach((item) => {
        let _value = 'data:image/png;base64,' + item.toString();
        formData.append('photo[]', _value);
      });
    }

    _deliverReceivedByPersonal(formData);
  };

  const list = (items) => {
    return items.map((item) => (
        <View style={{marginTop: 10, flexDirection: 'row', justifyContent: 'space-between'}}
              key={'item_' + item.id}>
          <Text numberOfLines={2} style={styleOrder.toolName}>{item.name}</Text>
          {isAddItem(item.id) !== -1 && (
              <Text numberOfLines={2} style={styleOrder.toolNote}>{toolItems[isAddItem(item.id)].note}</Text>
          )}
          <View style={{flexDirection: 'row', alignItems: 'center'}}>
                <TouchableWithoutFeedback onPress={() => {
                  navigation.navigate('ReturnToolScreen', {
                    item,
                    onSaveToolItem
                  });
                }}>
                  <FontAwesome
                      name='camera'
                      size={17}
                      color={Colors.darkGray}
                      style={{marginRight: 10}}
                  />
                </TouchableWithoutFeedback>
                {isAddItem(item.id) !== -1 && (
                    <TouchableWithoutFeedback style={{marginLeft: 10}}
                                              onPress={() => onDeleteToolItem(item.id)}>
                      <Entypo name="cross" size={34} color={Colors.red}/>
                    </TouchableWithoutFeedback>
                )}
              </View>
        </View>
    ));
  };

  const isAddItem = (id) => toolItems.findIndex((item) => item.id === id);
  const onSaveToolItem = (params, photo) => {
    let index = toolItems.findIndex((item) => item.id === params.id);
    if (index === -1) {
      setToolItems([...toolItems, {
        id: params.id,
        type: 'tool',
        image: `data:image/png;base64,${photo}`,
      }]);
    } else {
      let tmpToolItems = toolItems;
      tmpToolItems.splice(index, 1, {
        id: params.id,
        type: 'tool',
        image: `data:image/png;base64,${photo}`,
      });
      setToolItems([...tmpToolItems]);
    }
  }
  const onDeleteToolItem = (id) => {
    let index = toolItems.findIndex((item) => item.id === id);
    if (index !== -1) {
      let tmpToolItems = toolItems;
      tmpToolItems.splice(index, 1);
      setToolItems([...tmpToolItems]);
    }
  }

  const onSavePhoto = (item) => setPhoto([...photo, item]);

  const onDeletePhoto = (index) => {
    let _photo = photo;
    _photo.splice(index, 1);
    setPhoto([..._photo]);
  };

  return (
      <KeyboardAvoidingComponent>
        <SafeAreaView style={styles.container}>
          <View style={styles.headerNav}>
            <TouchableOpacity
                style={styles.headerBtn}
                onPress={() => {
                  navigation.goBack();
                }}
            >
              <FontAwesome name='arrow-left' size={34} color={Colors.darkGray}/>
            </TouchableOpacity>
          </View>

          <ScrollView bounces={false}>
            <View style={styles.containerInner}>
              {order && (
                  <View style={styles.headerBar}>
                    <View style={styles.headerRow}>
                      <Text style={styles.headerTitle}>
                        {t('orders.title')} #{order.fake_id || order.id}
                      </Text>
                      <Text style={styles.date}>{order.date}</Text>
                    </View>
                    <View style={{...styles.headerRow, marginBottom: 0}}>
                      <View>
                        <Text style={styles.objectTitle}>
                          {order.object.code} {order.object.name}
                        </Text>
                        <Text style={styles.objectTitle}>{order.address}</Text>
                      </View>
                    </View>
                  </View>
              )}

              {order?.items?.tool && order.items.tool.length > 0 && (
                  <View style={{...styleOrder.infoRow, marginBottom: 10}}>
                    <View style={styleOrder.orderPosition}>
                      <Text style={styleOrder.subTitle}>{t('common.tool')}</Text>
                      {list(order.items.tool)}
                    </View>
                  </View>
              )}

              <View style={styles.rowPhoto}>
                <Text>{t('driver.photo')}</Text>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <TouchableWithoutFeedback onPress={() => {
                    navigation.navigate('PhotoDeliveryScreen', {
                      onSavePhoto
                    });
                  }}>
                    <FontAwesome
                        name='camera'
                        size={24}
                        color={Colors.darkGray}
                        style={{marginRight: 10}}
                    />
                  </TouchableWithoutFeedback>
                </View>
              </View>

              {photo !== null && photo.length > 0 && (
                  <View style={styles.gridPhoto}>
                    {photo.map((item, index) => <View>
                      <View key={index} style={styles.previewPhoto}>
                        <TouchableWithoutFeedback onPress={() => {
                          setCurrentPhoto(item);
                          setShowPhoto(true);
                        }}>
                          <Image
                              source={{ uri: `data:image/png;base64,${item}`}}
                              style={styles.previewPhoto}
                          />
                        </TouchableWithoutFeedback>
                        <View style={styles.deletePhoto}>
                          <TouchableWithoutFeedback
                              onPress={() => onDeletePhoto(index)}>
                            <Entypo name="cross" size={34} color={Colors.red}/>
                          </TouchableWithoutFeedback>
                        </View>
                      </View>
                    </View>)}
                  </View>
              )}

              {photo !== null && photo.length > 0 && (
                  <GestureRecognizer onSwipeDown={() => setShowPhoto(false)}>
                    <Modal visible={showPhoto}>
                      <View style={styles.modalShowPhoto}>
                        <Image
                            source={{ uri: `data:image/png;base64,${currentPhoto}`}}
                            style={styles.fullShowPhoto}
                        />
                      </View>
                    </Modal>
                  </GestureRecognizer>
              )}

              <TextField
                  style={textInputStyles}
                  width={Platform.OS === 'ios' && width > height ? width - 140 : width - 40}
                  multiline={true}
                  value={comment}
                  placeholder={t('driver.enter_comment')}
                  onChange={(value) => {
                    setComment(value);
                  }}
              />

              <Button
                  small
                  style={styles.button}
                  disabled={loadingVisible || !order || order.id === null}
                  text={t('driver_pick.confirm_delivery')}
                  onPress={() => {
                    confirmDelivery();
                  }}
              />
            </View>
          </ScrollView>
        </SafeAreaView>
      </KeyboardAvoidingComponent>
  );
};

OrderReturnScreen.propTypes = {
  navigation: PropTypes.object.isRequired,
  route: PropTypes.object.isRequired,
  _setLoadingVisible: PropTypes.func,
  _deliverReceivedByPersonal: PropTypes.func,
  _getOrderInfo: PropTypes.func,
  loadingVisible: PropTypes.bool,
  curOrderInfo: PropTypes.object,
};

export default connect(
    mapStateToProps,
    mapDispatchToProps,
)(OrderReturnScreen);
