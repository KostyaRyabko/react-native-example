import React, { useEffect, useState, useRef } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import {
  StyleSheet,
  Dimensions,
  View,
  Text,
  Modal,
  TouchableWithoutFeedback,
  TouchableOpacity,
  ActivityIndicator,
  FlatList, useWindowDimensions,
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { Colors, Typography } from '../styles';

import {
  getSellerSearchOrderItem,
  setSellerSearchOrderItem,
} from '../actions/seller';

import LocalizationContext from '../context/LocalizationContext';
import Button from '../components/Button';
import TextField from '../components/TextField';
import { ScrollView } from 'react-native-gesture-handler';


const useStyle = (width, height) => {
  const textInputStyles = StyleSheet.create({
    input: {
      marginBottom: 0,
    },
    wrapper: {
      marginBottom: 0,
    },
  });

  const styles = StyleSheet.create({
    modalWrapper: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'rgba(0, 0, 0, .64)',
    },
    modalContent: {
      backgroundColor: Colors.white,
      width: width - 50,
      borderRadius: 15,
      padding: 20,
    },
    title: {
      ...Typography.interRegular,
      fontSize: 20,
      textAlign: 'center',
      color: Colors.black,
    },
    text: {
      ...Typography.interRegular,
      fontSize: 16,
      marginTop: 25,
    },
    contentInner: {
      marginTop: 20,
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 20,
    },
    col: {
      flexDirection: 'column',
    },
    resultWrapper: {
      marginTop: 20,
      marginBottom: 20,
      height: height * 0.3,
    },
    noResult: {
      ...Typography.interRegular,
      fontSize: 14,
      color: Colors.darkGray,
    },
    button: {
      width: (width - 100) / 2,
      marginBottom: 0,
    },
    loadingWrapper: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      position: 'absolute',
      top: 0,
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: Colors.bgOpacity,
      zIndex: 9999,
      borderRadius: 12,
    },
    searchContainer: {
      flex: 1,
    },
    mh20: {
      marginHorizontal: 20,
    },
    searchItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      borderWidth: 1,
      borderColor: Colors.lightGray,
      padding: 10,
      marginBottom: 10,
      borderRadius: 5,
    },
    itemData: {
      flexDirection: 'column',
      width: width - 150,
      marginRight: 10,
    },
    itemDataInner: {
      flexDirection: 'row',
    },
    itemName: {
      ...Typography.interRegular,
      color: Colors.black,
      fontSize: 14,
      marginBottom: 3,
    },
    dataCount: {
      ...Typography.interRegular,
      color: Colors.black,
      fontSize: 12,
      marginRight: 10,
    },
    typeIcon: {
      borderWidth: 1,
      borderColor: Colors.darkGray,
      borderRadius: 25,
      width: 25,
      height: 25,
      justifyContent: 'center',
      alignItems: 'center',
    },
    typeIconText: {
      color: Colors.darkGray,
    },
  });

  return { styles, textInputStyles };
};

const mapStateToProps = (state) => {
  return {
    curOrderInfo: state.order.curOrderInfo,
    loadingVisible: state.common.loadingVisible,
    orderSearchItems: state.seller.orderSearchItems,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    _getSellerSearchOrderItem: (value) =>
      dispatch(getSellerSearchOrderItem(value)),
    _setSellerSearchOrderItem: (value) =>
      dispatch(setSellerSearchOrderItem(value)),
  };
};

const SearchOrderItemModal = ({
  visible,
  onClose,
  data,
  onAdd,
  loading,
  orderSearchItems,
  _getSellerSearchOrderItem,
  _setSellerSearchOrderItem,
}: {
  visible: any;
  onClose: any;
  data: any;
  onAdd: any;
  loading: any;
  _getSellerSearchOrderItem: any;
  orderSearchItems: any;
  _setSellerSearchOrderItem: any;
}) => {
  const { width, height } = useWindowDimensions();
  const { styles, textInputStyles } = useStyle(width, height);
  const { t } = React.useContext(LocalizationContext);
  const isMountedRef = useRef(false);
  const searchTimeoutRef = useRef(null);
  const [search, setSearch] = useState('');
  const [searchResult, setSearchResult] = useState([]);
  const [curItem, setCurItem] = useState({
    id: null,
  });

  useEffect(() => {
    isMountedRef.current = true;
    if (isMountedRef.current) {
      setSearch('');
      _setSellerSearchOrderItem([]);
      setCurItem({
        id: null,
      });
    }
    return () => {
      isMountedRef.current = false;
    };
  }, [visible]);

  useEffect(() => {
    isMountedRef.current = true;
    if (isMountedRef.current) {
      let _orderSearchItems = orderSearchItems.filter((item) => {
        if (data.type === 'tooltype') {
          return !data.orderData.tooltype.includes(item.id);
        }
        if (data.type === 'material') {
          return !data.orderData.material.includes(item.id);
        }
        if (data.type === 'loan') {
          return !data.orderData.loan.includes(item.id);
        }
        return false;
      });
      setSearchResult(_orderSearchItems);
    }
    return () => {
      isMountedRef.current = false;
    };
  }, [orderSearchItems]);

  const _onAdd = (item) => {
    setCurItem(item);
  };

  const searchItems = () => {
    if (search.length >= 3) {
      const formData = new FormData();
      formData.append('search', search);
      formData.append('types', data.type);
      _getSellerSearchOrderItem(formData);
    } else {
      _setSellerSearchOrderItem([]);
    }
  };

  const getItemType = (item: any) => {
    if (item.type === 'tooltype') return 'V';
    if (item.type === 'material') return 'M';
    if (item.type === 'loan') return 'H';
  };

  return (
    <Modal visible={visible} transparent supportedOrientations={[
      'portrait', 
      'portrait-upside-down', 
      'landscape', 
      'landscape-left', 
      'landscape-right'
      ]}>
      <View style={styles.modalWrapper}>
        <View style={styles.modalContent}>
          {loading && (
            <View style={styles.loadingWrapper}>
              <ActivityIndicator size='large' color={Colors.darkBlue} />
            </View>
          )}
          <View>
            <Text style={styles.title}>{t('seller.search')}</Text>
          </View>

          <TouchableWithoutFeedback>
            <View>
              <ScrollView>
                <View style={styles.contentInner}>
                <View style={styles.col}>
                  <TextField
                    style={textInputStyles}
                    width={width - 90}
                    placeholder={t('seller.search_item')}
                    value={search}
                    onChange={(value) => {
                      setSearch(value);
                      setCurItem({
                        id: null,
                      });
                    }}
                    onTextInput={() => {
                      if (searchTimeoutRef.current) {
                        clearTimeout(searchTimeoutRef.current);
                        searchTimeoutRef.current = null;
                      }
                      searchTimeoutRef.current = setTimeout(() => {
                        searchItems();
                      }, 500);
                    }}
                  />
                </View>
                <View style={styles.resultWrapper}>
                  <FlatList
                    style={styles.searchContainer}
                    data={searchResult}
                    ListEmptyComponent={
                      <View style={styles.mh20}>
                        <Text style={styles.noResult}>
                          {t('search_item.start_search')}
                        </Text>
                      </View>
                    }
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({ item }) => {
                      return (
                        <TouchableOpacity
                          style={[
                            styles.searchItem,
                            curItem.id === item.id
                              ? { backgroundColor: Colors.lightGrayAccent }
                              : {},
                          ]}
                          onPress={() => {
                            _onAdd(item);
                          }}
                        >
                          <View style={styles.itemData}>
                            {item.type === 'tooltype' && (
                              <View style={styles.itemDataInner}>
                                <Text style={styles.itemName}>{item.name}</Text>
                              </View>
                            )}

                            {(item.type === 'material' ||
                              item.type === 'loan') && (
                              <View style={styles.itemDataInner}>
                                <Text
                                  style={styles.itemName}
                                >{`${item.code} - ${item.name}`}</Text>
                              </View>
                            )}

                            {(item.type === 'material' ||
                              item.type === 'loan') && (
                              <View style={styles.itemDataInner}>
                                <Text style={styles.dataCount}>
                                  {t('search_item.lager')}: {item.onStock}
                                </Text>
                                <Text style={styles.dataCount}>
                                  {t('search_item.rest')}: {item.restStock}
                                </Text>
                              </View>
                            )}
                          </View>
                          <View style={styles.typeIcon}>
                            <Text style={styles.typeIconText}>
                              {getItemType(item)}
                            </Text>
                          </View>
                        </TouchableOpacity>
                      );
                    }}
                  />
                </View>
                <View style={styles.row}>
                  <Button
                    small
                    disabled={curItem.id === null}
                    style={styles.button}
                    text={t('seller.add')}
                    onPress={() => {
                      onAdd({ type: data.type, item: curItem });
                    }}
                  />

                  <Button
                    small
                    style={styles.button}
                    text={t('common.close')}
                    onPress={() => {
                      onClose();
                    }}
                  />
                </View>
              </View>
              </ScrollView>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </View>
    </Modal>
  );
};

SearchOrderItemModal.propTypes = {
  visible: PropTypes.bool,
  loading: PropTypes.bool,
  data: PropTypes.any,
  onClose: PropTypes.func,
  onAdd: PropTypes.any,
  orderSearchItems: PropTypes.any,
  _getSellerSearchOrderItem: PropTypes.func,
  _setSellerSearchOrderItem: PropTypes.func,
};

SearchOrderItemModal.defaultProps = {
  visible: false,
  loading: false,
  onClose: () => {},
  onAdd: () => {},
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(SearchOrderItemModal);
