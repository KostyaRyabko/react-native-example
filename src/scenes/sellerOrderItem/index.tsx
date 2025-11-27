import React, { useState, useEffect, useRef, useMemo } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
} from 'react-native';
import { FontAwesome, Entypo, AntDesign } from '@expo/vector-icons';
import moment from 'moment';
import 'moment/locale/sv';

import {
  Id,
  OrderListItemProps,
  MaterialItemProps,
  RootReducerProps,
} from '../../types';

import LocalizationContext from '../../context/LocalizationContext';
import {useStyle} from './style';
import { Colors } from '../../styles';

import { setLoadingVisible } from '../../actions/common';
import { getOrderInfo, setOrderInfo } from '../../actions/order';
import {
  sellerApprove,
  sellerCancel,
  sellerUpdateOrderItems,
} from '../../actions/seller';
import { getCurrentOrder, getLoadingVisible } from '../../selectors';

import KeyboardAvoidingComponent from '../../components/KeyboardAvoidingComponent';
import TextField from '../../components/TextField';
import Button from '../../components/Button';
import SearchOrderItemModal from '../../containers/SearchOrderItemModal';

const mapStateToProps = (state: RootReducerProps) => {
  return {
    curOrderInfo: getCurrentOrder(state),
    loadingVisible: getLoadingVisible(state),
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    _getOrderInfo: (value) => dispatch(getOrderInfo(value)),
    _setLoadingVisible: (value) => dispatch(setLoadingVisible(value)),
    _sellerApprove: (value) => dispatch(sellerApprove(value)),
    _sellerCancel: (value) => dispatch(sellerCancel(value)),
    _sellerUpdateOrderItems: (value) => dispatch(sellerUpdateOrderItems(value)),
    _setOrderInfo: (value) => dispatch(setOrderInfo(value)),
  };
};

const SellerOrderItemScreen = ({
  navigation,
  route,
  _getOrderInfo,
  curOrderInfo,
  _setLoadingVisible,
  loadingVisible,
  _sellerApprove,
  _sellerCancel,
  _sellerUpdateOrderItems,
  _setOrderInfo,
}) => {
  const initialState = {
    order: {
      id: null,
      date: null,
      object: null,
      customer: null,
      note: null,
      customer_message: null,
      items: null,
      positions: null,
      status: null,
    },
    orderData: {},
  };
  const {styles, textInputStyles } = useStyle();
  const { t } = React.useContext(LocalizationContext);
  const isMountedRef = useRef(null);
  const [order, setOrder] = useState(initialState.order);
  const [items, setItems] = useState({});
  const [orderData, setOrderData] = useState<OrderListItemProps | any>(
    initialState.orderData,
  );
  const [searchItemModalVisible, setSearchItemModalVisible] = useState(false);
  const [type, setType] = useState('');

  const orderStatuses = {
    0: 'new',
    1: 'approved',
    2: 'ready',
    3: 'taken',
    4: 'delivered',
    5: 'cancelled',
    6: 'received',
  };

  useEffect(() => {
    isMountedRef.current = true;
    if (isMountedRef.current) {
      if (route.params && route.params.order) {
        getInfo(route.params.order);
        _setLoadingVisible(false);
      }
    }
    return () => {
      isMountedRef.current = false;
    };
  }, [route]);

  useEffect(() => {
    isMountedRef.current = true;
    if (isMountedRef.current) {
      let _curOrderInfo = { ...curOrderInfo };
      if (_curOrderInfo.items) {
        _curOrderInfo.items.material = _curOrderInfo.items.material.map(
          (subItem) => {
            let value = 0;
            //if (parseInt(subItem.onStock) >= parseInt(subItem.amount)) {
            value = isNaN(parseInt(subItem.amount))
              ? 0
              : parseInt(subItem.amount);
            //}
            // else if (parseInt(subItem.onStock) > 0) {
            //   value = parseInt(subItem.onStock);
            // }
            subItem.value = value;
            return subItem;
          },
        );

        _curOrderInfo.items.loan = _curOrderInfo.items.loan.map((subItem) => {
          let value = 0;
          //if (parseInt(subItem.onStock) >= parseInt(subItem.amount)) {

          value = isNaN(parseInt(subItem.amount))
            ? 0
            : parseInt(subItem.amount);
          //}
          // else if (parseInt(subItem.onStock) > 0) {
          //   value = parseInt(subItem.onStock);
          // }
          subItem.value = value;
          return subItem;
        });

        _curOrderInfo.items.tooltype = _curOrderInfo.items.tooltype.map(
          (subItem) => {
            subItem.value = null;
            return subItem;
          },
        );
      }
      setOrder(_curOrderInfo);
    }
    return () => {
      isMountedRef.current = false;
    };
  }, [curOrderInfo]);

  useEffect(() => {
    isMountedRef.current = true;
    if (isMountedRef.current) updateOrderData();

    return () => (isMountedRef.current = false);
  }, [order]);

  const getInfo = (order: OrderListItemProps): void => {
    const formData = new FormData();
    formData.append('id', order.id as string | Blob);
    _getOrderInfo(formData);
  };

  const getToolList = (order: OrderListItemProps) => {
    if (order.items.tooltype) {
      if (order.items.tooltype.length < 1) {
        return (
          <View>
            <Text style={styles.noResult}>{t('seller.no_tools')}</Text>
          </View>
        );
      }

      return order.items.tooltype.map(
        (tool: MaterialItemProps, index: number) => {
          return (
            <View key={'key_' + tool.id + index} style={styles.toolItem}>
              <View style={styles.toolData}>
                <Text style={styles.toolName}>{tool.name}</Text>
              </View>
              {order.status === 0 && (
                <TouchableOpacity
                  style={styles.iconWrapper}
                  onPress={() => {
                    trashItem('tool', tool, index);
                  }}
                >
                  <FontAwesome name='trash' size={30} color={Colors.darkGray} />
                </TouchableOpacity>
              )}
            </View>
          );
        },
      );
    }
  };

  const getMaterialList = (order: OrderListItemProps) => {
    if (order.items.material) {
      if (order.items.material.length < 1) {
        return (
          <View>
            <Text style={styles.noResult}>{t('seller.no_materials')}</Text>
          </View>
        );
      }

      return order.items.material.map(
        (material: MaterialItemProps, index: number) => {
          return (
            <View key={'key_' + material.id + index} style={styles.toolItem}>
              <View style={styles.toolData}>
                <View style={styles.toolInfo}>
                  <Text style={styles.toolName}>{material.name}</Text>
                  <View style={styles.materialInfo}>
                    <Text style={styles.countInfo}>
                      {t('order.amount')}:{' '}
                      {material.amount ? parseInt(material.amount) : 0}
                    </Text>
                    <Text style={styles.countInfo}>
                      {t('order.lager')}:{' '}
                      {material.onStock ? parseInt(material.onStock) : 0}
                    </Text>
                  </View>
                </View>
              </View>
              <TextField
                type='number'
                editable={order.status === 0}
                style={textInputStyles}
                width={70}
                value={material.value.toString()}
                onChange={(value) => {
                  setMaterialAmount(material.id, value);
                }}
                onFocus={() => {
                  // @ts-expect-error
                  if (material.value.toString() == 0) {
                    setMaterialAmount(material.id, '');
                  }
                }}
                onEndEditing={(event) => {
                  if (event.nativeEvent.text === '') {
                    setMaterialAmount(material.id, 0);
                  }
                }}
              />
              {order.status === 0 && (
                <TouchableOpacity
                  style={styles.iconWrapper}
                  onPress={() => {
                    trashItem('material', material, index);
                  }}
                >
                  <FontAwesome name='trash' size={30} color={Colors.darkGray} />
                </TouchableOpacity>
              )}
            </View>
          );
        },
      );
    }
  };

  const getLoanList = (order: OrderListItemProps) => {
    if (order.items.loan) {
      if (order.items.loan.length < 1) {
        return (
          <View>
            <Text style={styles.noResult}>{t('seller.no_loans')}</Text>
          </View>
        );
      }

      return order.items.loan.map((loan: MaterialItemProps, index: number) => {
        return (
          <View key={'key_' + loan.id + index} style={styles.toolItem}>
            <View style={styles.toolData}>
              <View>
                <Text style={styles.toolName}>{loan.name}</Text>
                <View style={styles.materialInfo}>
                  <Text style={styles.countInfo}>
                    {t('order.amount')}:{' '}
                    {loan.amount ? parseInt(loan.amount) : 0}
                  </Text>
                  <Text style={styles.countInfo}>
                    {t('order.lager')}:{' '}
                    {loan.onStock ? parseInt(loan.onStock) : 0}
                  </Text>
                </View>
              </View>
            </View>
            <TextField
              type='number'
              editable={order.status === 0}
              style={textInputStyles}
              width={70}
              value={loan.value.toString()}
              onFocus={() => {
                // @ts-expect-error
                if (loan.value.toString() == 0) {
                  setLoanAmount(loan.id, '');
                }
              }}
              onChange={(value) => {
                setLoanAmount(loan.id, value);
              }}
              onEndEditing={(event) => {
                if (event.nativeEvent.text === '') {
                  setLoanAmount(loan.id, 0);
                }
              }}
            />
            {order.status === 0 && (
              <TouchableOpacity
                style={styles.iconWrapper}
                onPress={() => {
                  trashItem('loan', loan, index);
                }}
              >
                <FontAwesome name='trash' size={30} color={Colors.darkGray} />
              </TouchableOpacity>
            )}
          </View>
        );
      });
    }
  };

  const setLoanAmount = (loan_id: Id, value: any) => {
    let _curOrderInfo = { ...order };
    if (_curOrderInfo.items) {
      _curOrderInfo.items.loan = _curOrderInfo.items.loan.map((subItem) => {
        if (subItem.id === loan_id) {
          subItem.value = value;
          subItem.amount = value;
        }
        return subItem;
      });
    }

    setOrder(_curOrderInfo);
  };

  const setMaterialAmount = (material_id: Id, value: any): void => {
    let _curOrderInfo = { ...order };
    if (_curOrderInfo.items) {
      _curOrderInfo.items.material = _curOrderInfo.items.material.map(
        (subItem) => {
          if (subItem.id === material_id) {
            subItem.value = value;
            subItem.amount = value;
          }
          return subItem;
        },
      );
    }
    setOrder(_curOrderInfo);
  };

  const addItem = (type: string, item: any): void => {
    let _curOrderInfo = { ...order };
    if (type === 'tooltype') {
      let _exists = _curOrderInfo.items.tooltype.find((subItem) => {
        return subItem.id === item.id;
      });
      if (!_exists) {
        _curOrderInfo.items.tooltype.push(item);
      }
    }
    if (type === 'material') {
      let _exists = _curOrderInfo.items.material.find((subItem) => {
        return subItem.id === item.id;
      });
      if (!_exists) {
        _curOrderInfo.items.material.push({ ...item, value: 0 });
      }
    }
    if (type === 'loan') {
      let _exists = _curOrderInfo.items.loan.find((subItem) => {
        return subItem.id === item.id;
      });
      if (!_exists) {
        _curOrderInfo.items.loan.push({ ...item, value: 0 });
      }
    }
    setOrder(_curOrderInfo);
  };

  const trashItem = (type: string, item: any, index: number): void => {
    let _curOrderInfo = { ...order };
    if (type === 'tool') {
      _curOrderInfo.items.tooltype = _curOrderInfo.items.tooltype.filter(
        (tool, key) => {
          return tool.id !== item.id && key !== index;
        },
      );
    }
    if (type === 'material') {
      _curOrderInfo.items.material = _curOrderInfo.items.material.filter(
        (material, key) => {
          return material.id !== item.id && key !== index;
        },
      );
    }
    if (type === 'loan') {
      _curOrderInfo.items.loan = _curOrderInfo.items.loan.filter(
        (loan, key) => {
          return loan.id !== item.id && key !== index;
        },
      );
    }
    setOrder(_curOrderInfo);
  };

  const saveOrder = (): void => {
    _setOrderInfo(order);
    const formData = new FormData();
    formData.append('id', order.id);
    formData.append('jsonList', JSON.stringify(items));
    _sellerUpdateOrderItems(formData);
  };

  const cancelOrder = (): void => {
    const formData = new FormData();
    formData.append('id', order.id);
    _sellerCancel(formData);
  };

  const approveOrder = (): void => {
    _setOrderInfo(order);
    const formData = new FormData();
    formData.append('id', order.id);
    formData.append('jsonList', JSON.stringify(items));
    _sellerApprove(formData);
  };

  const updateOrderData = (): void => {
    let _items = {
      tooltype: [],
      material: [],
      loan: [],
    };
    let _data = {
      tooltype: [],
      material: [],
      loan: [],
    };

    if (order.items) {
      order.items.tooltype.forEach((subItem) => {
        _items.tooltype.push({
          id: subItem.id,
        });
        _data.tooltype.push(subItem.id);
      });
      order.items.material.forEach((subItem) => {
        _items.material.push({
          id: subItem.id,
          amount: subItem.value,
        });
        _data.material.push(subItem.id);
      });
      order.items.loan.forEach((subItem) => {
        _items.loan.push({
          id: subItem.id,
          amount: subItem.value,
        });
        _data.material.push(subItem.id);
      });
    }
    setItems(_items);
    setOrderData(_data);
  };

  const getPositionCount = useMemo(() => {
    let count = 0;

    if (order.items) {
      order.items.tooltype.forEach(() => {
        count++;
      });
      order.items.material.forEach(() => {
        count++;
      });
      order.items.loan.forEach(() => {
        count++;
      });
    }

    return count;
  }, [order.items]);

  return (
    <KeyboardAvoidingComponent>
      <SafeAreaView style={styles.container}>
        <View style={styles.headerNav}>
          <TouchableOpacity
            style={styles.headerBtn}
            onPress={() => {
              navigation.navigate('SellerOrderScreen');
            }}
          >
            <FontAwesome name='arrow-left' size={34} color={Colors.darkGray} />
          </TouchableOpacity>
        </View>

        {order && order.id !== null && order.object && order.items && (
          <View>
            <View style={styles.headerBar}>
              <View>
                <Text style={styles.headerTitle}>
                  {t('order.title')} #{order.fake_id || order.id}
                </Text>
                <Text style={styles.headerStatus}>
                  {t('order.status')}:{' '}
                  {t(`order.${orderStatuses[order.status]}`)}
                </Text>
              </View>
              <View style={styles.headerActions}>
                <TouchableOpacity
                  style={[styles.headerAction, { marginRight: 10 }]}
                  disabled={order.status !== 0}
                  onPress={() => {
                    if (order.status === 0) {
                      navigation.navigate('SellerCreateOrderScreen', {
                        mode: 'edit',
                        order,
                      });
                    }
                  }}
                >
                  <Entypo
                    name='edit'
                    size={34}
                    color={
                      order.status !== 0 ? Colors.lightGray : Colors.darkGray
                    }
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  disabled={order.status !== 0}
                  style={styles.headerAction}
                  onPress={() => {
                    if (order.status === 0) {
                      cancelOrder();
                    }
                  }}
                >
                  <Entypo
                    name='trash'
                    size={34}
                    color={
                      order.status !== 0 ? Colors.lightGray : Colors.darkGray
                    }
                  />
                </TouchableOpacity>
              </View>
            </View>

            <View style={styles.headerInfo}>
              <View style={styles.objectData}>
                <Text
                  style={styles.objectTitle}
                >{`${order.object.code} - ${order.object.name}`}</Text>
                <Text style={styles.customerName}>{order.customer.name}</Text>
              </View>

              <View style={styles.headerSteps}>
                <Text style={styles.orderDate}>
                  {moment(order.date).format('YY-MM-DD')}
                </Text>
                <View style={styles.headerStep}>
                  <Text style={styles.headerStepText}>{getPositionCount}</Text>
                </View>
              </View>
            </View>

            <ScrollView style={styles.list} bounces={false}>
              <View style={styles.content}>
                <View>
                  <View style={styles.addBtnWrapper}>
                    <Text style={styles.itemTitle}>{t('common.tool')}</Text>
                    {order.status === 0 && (
                      <TouchableOpacity
                        style={styles.addBtn}
                        onPress={() => {
                          setType('tooltype');
                          setSearchItemModalVisible(true);
                        }}
                      >
                        <AntDesign
                          style={styles.addBtnIcon}
                          name='pluscircleo'
                          size={14}
                          color={Colors.black}
                        />
                        <Text style={styles.addBtnText}>{t('seller.add')}</Text>
                      </TouchableOpacity>
                    )}
                  </View>

                  <View>{getToolList(order)}</View>
                </View>

                <View>
                  <View style={styles.addBtnWrapper}>
                    <Text style={styles.itemTitle}>{t('common.material')}</Text>
                    {order.status === 0 && (
                      <TouchableOpacity
                        style={styles.addBtn}
                        onPress={() => {
                          setType('material');
                          setSearchItemModalVisible(true);
                        }}
                      >
                        <AntDesign
                          style={styles.addBtnIcon}
                          name='pluscircleo'
                          size={14}
                          color={Colors.black}
                        />
                        <Text style={styles.addBtnText}>{t('seller.add')}</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                  <View>{getMaterialList(order)}</View>
                </View>

                <View>
                  <View style={styles.addBtnWrapper}>
                    <Text style={styles.itemTitle}>{t('common.loan')}</Text>
                    {order.status === 0 && (
                      <TouchableOpacity
                        style={styles.addBtn}
                        onPress={() => {
                          setType('loan');
                          setSearchItemModalVisible(true);
                        }}
                      >
                        <AntDesign
                          style={styles.addBtnIcon}
                          name='pluscircleo'
                          size={14}
                          color={Colors.black}
                        />
                        <Text style={styles.addBtnText}>{t('seller.add')}</Text>
                      </TouchableOpacity>
                    )}
                  </View>
                  <View>{getLoanList(order)}</View>
                </View>

                {/* {order.status === 2 && (
                  <View style={styles.footerAction}>
                    <Button
                      small
                      style={styles.btnConfirm}
                      text={'Reopen order'}
                      onPress={() => {
                        reopenOrder(order.id);
                      }}
                    />
                  </View>
                )} */}

                {order.status === 0 && (
                  <View style={styles.footerAction}>
                    <Button
                      small
                      style={styles.btnConfirm}
                      text={t('common.save')}
                      onPress={() => {
                        // should it be like save or update?
                        saveOrder();
                      }}
                    />

                    {order.status === 0 && (
                      <Button
                        small
                        style={styles.btnConfirm}
                        text={t('common.approve')}
                        onPress={() => {
                          approveOrder();
                        }}
                      />
                    )}
                  </View>
                )}
                {order.note !== null && order.note !== '' && (
                    <View>
                      <Text style={styles.subTitle}>{t('driver.note')}</Text>
                      <View style={styles.descWrapper}>
                        <Text style={styles.desc}>{order.note}</Text>
                      </View>
                    </View>
                )}
                {order.customer_message ? (
                    <View>
                      <Text style={styles.subTitle}>{t('driver.customer_note')}</Text>
                      <View style={styles.descWrapper}>
                        <Text style={styles.desc}>{order?.customer_message}</Text>
                      </View>
                    </View>
                ) : null}
                <Button
                    small
                    style={{ ...styles.button, marginTop: 0 }}
                    disabled={loadingVisible || !order || order.id === null}
                    text={t('common.showHistory')}
                    onPress={() => navigation.navigate('OrderHistoryScreen', {
                      orderId: order.id,
                    })}
                />
              </View>
            </ScrollView>

            <SearchOrderItemModal
              visible={searchItemModalVisible}
              loading={loadingVisible}
              data={{
                type,
                orderData,
              }}
              onClose={() => {
                setSearchItemModalVisible(false);
              }}
              onAdd={({ type, item }) => {
                setSearchItemModalVisible(false);
                addItem(type, item);
              }}
            />
          </View>
        )}
      </SafeAreaView>
    </KeyboardAvoidingComponent>
  );
};

SellerOrderItemScreen.propTypes = {
  navigation: PropTypes.object.isRequired,
  route: PropTypes.object.isRequired,
  _getOrderInfo: PropTypes.func,
  _setLoadingVisible: PropTypes.func,
  _sellerApprove: PropTypes.func,
  _sellerCancel: PropTypes.func,
  _sellerUpdateOrderItems: PropTypes.func,
  curOrderInfo: PropTypes.object,
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(SellerOrderItemScreen);
