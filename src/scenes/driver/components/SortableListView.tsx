// import React, { useRef, useState, useEffect, useCallback } from 'react';
// import PropTypes from 'prop-types';
// import { connect } from 'react-redux';
// import Constants from 'expo-constants';
// import {
//   StyleSheet,
//   Text,
//   View,
//   Dimensions,
//   Platform,
//   Animated,
//   Easing,
//   TouchableOpacity,
//   FlatList,
//   ScrollView,
// } from 'react-native';

// import { FontAwesome, Feather } from '@expo/vector-icons';

// import * as NavigationService from '../../../services/NavigationService';
// import { getData, storeData } from '../../../services/localStorage';
// import LocalizationContext from '../../../context/LocalizationContext';

// import { setLoadingVisible } from '../../../actions/common';

// import commonStyles from '../style';
// import { Colors } from '../../../styles';

// import Button from '../../../components/Button';

// const { statusBarHeight } = Constants;

// const { height, width } = Dimensions.get('window');

// const listHeight = height - 280 - statusBarHeight;

// const styles = StyleSheet.create({
//   wrapper: {
//     flex: 1,
//     flexDirection: 'column',
//   },
//   contentContainer: {
//     width,
//     paddingBottom: 5,
//   },
//   row: {
//     backgroundColor: Colors.white,
//     flexDirection: 'row',
//     justifyContent: 'flex-start',
//     alignItems: 'center',
//     marginHorizontal: 20,
//     width: width - 40,
//     flexWrap: 'wrap',
//     borderRadius: 5,
//     overflow: 'hidden',

//     marginTop: 5,
//     ...Platform.select({
//       ios: {
//         shadowColor: 'rgba(0,0,0,0.2)',
//         shadowOpacity: 1,
//         shadowOffset: { height: 2, width: 2 },
//         shadowRadius: 2,
//       },
//       android: {
//         elevation: 0,
//       },
//     }),
//   },
//   rowLine: {
//     display: 'flex',
//     height: 65,
//     width: 5,
//     marginRight: 10,
//   },
//   rowInner: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   routeBtnWrapper: {
//     flex: 1,
//     marginTop: 20,
//   },
//   routeBtn: {
//     marginHorizontal: 20,
//     backgroundColor: Colors.primaryAccent,
//   },
// });

// const mapStateToProps = (state) => {
//   return {
//     loadingVisible: state.common.loadingVisible,
//   };
// };

// const mapDispatchToProps = (dispatch) => {
//   return {
//     _setLoadingVisible: (value) => dispatch(setLoadingVisible(value)),
//   };
// };

// const SortableListView = ({ data, _setLoadingVisible, loadingVisible }) => {
//   const { t } = React.useContext(LocalizationContext);
//   const isMountedRef = useRef(null);
//   const [orderList, setOrderList] = useState([]);
//   const [dataOrder, setDataOrder] = useState([]);
//   const [keysOrder, setKeysOrder] = useState<string | string[]>([]);
//   const [scrollEnabled, setScrollEnabled] = useState(true);

//   useEffect(() => {
//     _setLoadingVisible(true);
//   }, []);

//   useEffect(() => {
//     isMountedRef.current = true;
//     if (isMountedRef.current) {
//       setOrderList(data);
//       setDataOrder(Object.keys(data));

//       if (data.length > 0) {
//         getData('driver_order_sorting').then((result) => {
//           setKeysOrder(result);

//           let sorting = Object.keys(data);

//           let _orderList = [];
//           if (result) {
//             sorting = JSON.parse(result);

//             let _data = data;
//             let _dataRest = _data.filter((item) => {
//               return !sorting.includes(item.id);
//             });

//             sorting.forEach((key) => {
//               let found = false;
//               _data.forEach((item, index) => {
//                 if (!found && item.id == key) {
//                   _orderList.push(index);
//                   found = true;
//                 }
//               });
//             });

//             _dataRest.forEach((dataItem) => {
//               let found = false;
//               _data.forEach((item, index) => {
//                 if (!found && item.id == dataItem.id) {
//                   _orderList.push(index);
//                   found = true;
//                 }
//               });
//             });
//           } else {
//             _orderList = Object.keys(data);
//           }
//           if (isMountedRef.current) {
//             setOrderList(data);
//             setDataOrder(_orderList);
//             _setLoadingVisible(false);
//           }
//         });
//       } else {
//         _setLoadingVisible(false);
//       }
//     }
//     return () => {
//       isMountedRef.current = false;
//     };
//   }, [data, keysOrder]);

//   const handleOrderChange = useCallback(
//     (indexToSwap, currentIndex) => {
//       let prevValue = dataOrder[indexToSwap];
//       dataOrder[indexToSwap] = dataOrder[currentIndex];
//       dataOrder[currentIndex] = prevValue;

//       storeOrderData(dataOrder);
//     },
//     [dataOrder],
//   );

//   const renderItem = ({ item, index }) => {
//     const prevIndex = index - 1;
//     const nextIndex = index + 1;
//     const currentIndex = index;

//     const isFirst = prevIndex < 0;
//     const isLast = nextIndex > dataOrder.length - 1;

//     const onOrderChange = (direction) => {
//       const indexToSwap = direction === 'next' ? nextIndex : prevIndex;

//       handleOrderChange(indexToSwap, currentIndex);
//     };

//     return (
//       <Row
//         data={item}
//         active={false}
//         onOrderChange={onOrderChange}
//         isFirst={isFirst}
//         isLast={isLast}
//       />
//     );
//   };

//   const sortArray = () => {
//     let _orderList = [];
//     let keysOrder = [];

//     dataOrder.forEach((key) => {
//       keysOrder.push(orderList[key].id);
//     });

//     keysOrder.forEach((key) => {
//       let found = false;
//       orderList.forEach((item) => {
//         if (!found && item.id == key) {
//           _orderList.push(item);
//           found = true;
//           return false;
//         } else {
//           return true;
//         }
//       });
//     });

//     return _orderList;
//   };

//   const storeOrderData = (nextOrder) => {
//     let keysOrder = [];
//     nextOrder.forEach((key) => {
//       keysOrder.push(orderList[key].id);
//     });

//     setKeysOrder(keysOrder);
//     setDataOrder(nextOrder);
//     storeData('driver_order_sorting', JSON.stringify(keysOrder));
//   };

//   return (
//     <ScrollView style={styles.wrapper}>
//       {/* style={styles.listWrapper} */}
//       <View>
//         {orderList.length > 0 && !loadingVisible && (
//           <FlatList
//             scrollEnabled={scrollEnabled}
//             bounces={false}
//             data={
//               orderList !== null && orderList.length !== 0
//                 ? orderList.sort(function (a, b) {
//                     return (
//                       keysOrder &&
//                       keysOrder.indexOf(a.id) -
//                         (keysOrder && keysOrder.indexOf(b.id))
//                     );
//                   })
//                 : []
//             }
//             renderItem={renderItem}
//             // style={styles.list}
//             contentContainerStyle={styles.contentContainer}
//           />
//         )}

//         {orderList.length === 0 && (
//           <View style={commonStyles.mh20}>
//             <Text style={commonStyles.noResult}>{t('common.no_orders')}</Text>
//           </View>
//         )}
//       </View>

//       <View style={styles.routeBtnWrapper}>
//         {orderList.length !== 0 && (
//           <Button
//             small
//             style={styles.routeBtn}
//             text={t('driver.show_route')}
//             onPress={() => {
//               let _orderList = sortArray();
//               NavigationService.navigate('DeliveryRouteScreen', {
//                 waypoints: _orderList,
//               });
//             }}
//           />
//         )}
//       </View>
//     </ScrollView>
//   );
// };

// SortableListView.propTypes = {
//   data: PropTypes.array,
//   _setLoadingVisible: PropTypes.func,
//   loadingVisible: PropTypes.bool,
// };

// export default connect(mapStateToProps, mapDispatchToProps)(SortableListView);

// const Row = ({ data, active, onOrderChange, isFirst, isLast }) => {
//   const isMountedRef = useRef(null);
//   const _active = new Animated.Value(0);
//   const _style = {
//     ...Platform.select({
//       ios: {
//         transform: [
//           {
//             scale: _active.interpolate({
//               inputRange: [0, 1],
//               outputRange: [1, 1.1],
//             }),
//           },
//         ],
//         shadowRadius: _active.interpolate({
//           inputRange: [0, 1],
//           outputRange: [2, 10],
//         }),
//       },

//       android: {
//         transform: [
//           {
//             scale: _active.interpolate({
//               inputRange: [0, 1],
//               outputRange: [1, 1.07],
//             }),
//           },
//         ],
//         elevation: _active.interpolate({
//           inputRange: [0, 1],
//           outputRange: [2, 6],
//         }),
//       },
//     }),
//   };

//   const { priority, id, object, address, shipping_name } = data;

//   // useEffect(() => {
//   //   isMountedRef.current = true;
//   //   if (isMountedRef.current) {
//   //     Animated.timing(_active, {
//   //       duration: 300,
//   //       easing: Easing.bounce,
//   //       toValue: Number(active),
//   //       useNativeDriver: true,
//   //     }).start();
//   //   }
//   //   return () => {
//   //     isMountedRef.current = false;
//   //   };
//   // }, [active]);

//   const getColor = (number: number): string => {
//     switch (number) {
//       case 1:
//         return Colors.lightGray;

//       case 2:
//         return Colors.orange;

//       case 3:
//         return Colors.red;

//       default:
//         return Colors.lightGray;
//     }
//   };

//   return (
//     <Animated.View style={[styles.row, _style]}>
//       <View key={id} style={styles.rowInner}>
//         <View
//           style={{
//             ...styles.rowLine,
//             backgroundColor: getColor(priority),
//           }}
//         ></View>
//         <TouchableOpacity
//           style={[commonStyles.itemInner, { width: width - 115 }]}
//           onPress={() => {
//             NavigationService.navigate('DriverDeliverScreen', {
//               order: data,
//             });
//           }}
//         >
//           {/* <View style={commonStyles.itemIcon}>
//             <Feather
//               name='truck'
//               size={width < 400 ? 20 : 24}
//               color={Colors.darkGray}
//             />
//           </View> */}

//           {/* <View style={commonStyles.itemIdWrapper}>
//             <Text style={commonStyles.itemId}>#{data.id}</Text>
//           </View> */}

//           <View style={commonStyles.deliverItemListData}>
//             <Text style={commonStyles.itemName}>{`${object.name}`}</Text>
//             <Text style={commonStyles.itemShipping}>{`${shipping_name}`}</Text>
//             <Text style={commonStyles.itemCustomerAddress}>{address}</Text>
//           </View>
//           {/* <View style={commonStyles.itemPositionsWrapper}>
//             <Text style={commonStyles.itemPositions}>{data.positions}</Text>
//           </View> */}
//         </TouchableOpacity>

//         <View style={commonStyles.itemMoveIconWrapper}>
//           <TouchableOpacity
//             style={isFirst ? commonStyles.disabled : commonStyles.controlButton}
//             onPress={() => onOrderChange('prev')}
//             disabled={isFirst}
//           >
//             <FontAwesome
//               style={commonStyles.itemMoveIcon}
//               name='caret-up'
//               size={width < 400 ? 16 : 18}
//               color={Colors.darkGray}
//             />
//           </TouchableOpacity>

//           <TouchableOpacity
//             style={isLast ? commonStyles.disabled : commonStyles.controlButton}
//             onPress={() => onOrderChange('next')}
//             disabled={isLast}
//           >
//             <FontAwesome
//               style={commonStyles.itemMoveIcon}
//               name='caret-down'
//               size={width < 400 ? 16 : 18}
//               color={Colors.darkGray}
//             />
//           </TouchableOpacity>
//         </View>
//       </View>
//     </Animated.View>
//   );
// };

import React, {useCallback, useEffect, useRef, useState} from 'react';
import PropTypes from 'prop-types';
import {connect} from 'react-redux';
import Constants from 'expo-constants';
import {
  ActivityIndicator,
  Animated,
  Dimensions,
  Platform, RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback, useWindowDimensions,
  View,
} from 'react-native';
// import Swipeable from 'react-native-swipeable';
import DraggableFlatList, {ScaleDecorator} from "react-native-draggable-flatlist";

import {Entypo, MaterialCommunityIcons, MaterialIcons, FontAwesome5} from '@expo/vector-icons';

import * as NavigationService from '../../../services/NavigationService';
import {getData, storeData} from '../../../services/localStorage';
import LocalizationContext from '../../../context/LocalizationContext';

import {setLoadingVisible} from '../../../actions/common';
import {driverResort} from '../../../actions/driver';

import {driverStyle} from '../style';
import {Colors, Typography} from '../../../styles';

import Button from '../../../components/Button';
import {getStatusColor} from '../../../utils';
import {Menu} from "react-native-material-menu";


const useStyle = () => {
  const { height, width } = useWindowDimensions();
  const styles = StyleSheet.create({
    list: {
      flex: 1,
    },
    listWrapper: {
      flex: 9,
    },
    wrapper: {
      flex: 1,
      flexDirection: 'column',
      height: width > height ? height : height * 0.64,
    },
    contentContainer: {
      width,
      paddingBottom: 5,
    },
    row: {
      backgroundColor: Colors.white,
      flexDirection: 'row',
      justifyContent: 'flex-start',
      alignItems: 'center',
      marginHorizontal: 20,
      width: Platform.OS === 'ios' && width > height ? width - 140 : width - 40,
      flexWrap: 'wrap',
      borderRadius: 5,
      overflow: 'hidden',

      marginTop: 5,
      ...Platform.select({
        ios: {
          shadowColor: 'rgba(0,0,0,0.2)',
          shadowOpacity: 1,
          shadowOffset: { height: 2, width: 2 },
          shadowRadius: 2,
        },
        android: {
          elevation: 0,
        },
      }),
    },
    rowLine: {
      display: 'flex',
      height: 80,
      width: 5,
      marginRight: 10,
    },
    rowInner: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    routeBtnWrapper: {
      flex: 1,
      marginTop: 20,
    },
    routeBtn: {
      marginHorizontal: 20,
      backgroundColor: Colors.primaryAccent,
    },
    menuItem: {
      justifyContent: 'center',
      alignItems: 'center',
      flexDirection: 'row',
      flex: 1,
      paddingVertical: 5,
      paddingHorizontal: 10,
    },
    swipeItem: {
      width: 330,
      flex: 1,
      borderRadius: 5,
    }
  });
  return { styles };
};

const mapStateToProps = (state) => {
  return {
    loadingVisible: state.common.loadingVisible,
    loadingResort: state.common.loadingResort,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    _setLoadingVisible: (value) => dispatch(setLoadingVisible(value)),
    _driverResort: (value) => dispatch(driverResort(value)),
  };
};

const SortableListView = ({ data, _setLoadingVisible, loadingVisible, _driverResort, loadingResort, onRefresh, refreshing }) => {
  const { t } = React.useContext(LocalizationContext);
  const { height, width } = useWindowDimensions();
  const isMountedRef = useRef(null);
  const scrollList = useRef(null);
  const [orderList, setOrderList] = useState([]);
  const [dataOrder, setDataOrder] = useState([]);
  const [visible, setVisible] = useState(false);
  const [indexMoveItem, setIndexMoveItem] = useState(0);
  const [selectItem, setSelectItem] = useState([]);
  const [loading, setLoading] = useState([]);
  const { styles } = useStyle();
  const { commonStyles } = driverStyle();

  const hideMenu = () => setVisible(false);
  const showMenu = (index) => {
    setIndexMoveItem(index)
    setVisible(true);
  };

  useEffect(() => {
    isMountedRef.current = true;
    if (isMountedRef.current) {
      _setLoadingVisible(true);
      setOrderList(data);
      setDataOrder(Object.keys(data));
      if (data.length > 0) {
        getData('driver_order_sorting').then((result) => {
          let sorting = Object.keys(data);
          let _orderList = [];
          if (result) {
            sorting = JSON.parse(result);
            let _data = data;
            let _dataRest = _data.filter((item) => {
              return !sorting.includes(item.id);
            });

            sorting.forEach((key) => {
              let found = false;
              _data.forEach((item, index) => {
                if (!found && item.id == key && !_orderList.includes(index)) {
                  _orderList.push(index);
                  found = true;
                }
              });
            });

            _dataRest.forEach((dataItem) => {
              let found = false;
              _data.forEach((item, index) => {
                if (!found && item.id == dataItem.id && !_orderList.includes(index)) {
                  _orderList.push(index);
                  found = true;
                }
              });
            });
          } else {
            _orderList = Object.keys(data);
          }
          if (isMountedRef.current) {
            setOrderList(data);
            setDataOrder(_orderList);
            _setLoadingVisible(false);
          }
        });
      } else {
        _setLoadingVisible(false);
      }
    }
    return () => {
      isMountedRef.current = false;
    };
  }, [data]);
  useEffect(() => {
    if(!loadingResort) setLoading([]);
  }, [loadingResort]);

  const _renderRow = ({ item, drag, getIndex }) => {
      return <Row data={item} drag={drag} isAddItem={isAddItem(item.id)} onOpen={() => showMenu(getIndex())} loading={loading} />;
  };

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

  const sortArray = () => {
    let _orderList = [];
    let keysOrder = [];
    dataOrder.forEach((key) => {
      keysOrder.push(orderList[key].id);
    });
    keysOrder.forEach((key) => {
      let found = false;
      orderList.forEach((item) => {
        if (!found && item.id == key) {
          _orderList.push(item);
          found = true;
          return false;
        } else {
          return true;
        }
      });
    });
    return _orderList;
  };

  const storeOrderData = (nextOrder, from, to) => {
    let keysOrder = [];
    setLoading([...loading, nextOrder[to].id]);
    setTimeout(() => {
      _setDriverResort(nextOrder[to].id, nextOrder);
    }, 1000);

    setDataOrder(Object.keys(nextOrder));
    setOrderList(nextOrder);
    storeData('driver_order_sorting', JSON.stringify(keysOrder));
  };

  const _setDriverResort = (id, orders) => {
    const formData = new FormData();
    let _orders = [];
    orders.forEach((item) => {
      _orders.push(item.id);
    });
    formData.append('order_id', id);
    formData.append('orders', JSON.stringify(_orders));
    _driverResort(formData);
  }

  const _onRefresh = useCallback(() => {
    onRefresh();
  }, []);

  return (
    <View style={styles.wrapper}>
      <View style={styles.listWrapper}>
        {orderList.length > 0 && !loadingVisible && (
            <DraggableFlatList
                ref={scrollList}
                data={orderList}
                dragItemOverflow
                onDragEnd={({ data, from, to }) => storeOrderData(data, from, to)}
                keyExtractor={(item) => item.id.toString()}
                renderItem={_renderRow}
                activationDistance={10}
                refreshControl={
                  <RefreshControl refreshing={refreshing} onRefresh={_onRefresh} />
                }
            />
        )}
        <Menu
            visible={visible}
            onRequestClose={hideMenu}
            style={{ top: height * 0.5, left: '33%' }}
        >
          <View style={styles.menuItem}>
            <TouchableOpacity onPress={() => {
              if(indexMoveItem !== 0) {
                let _orderList = orderList;
                const item = _orderList[indexMoveItem];
                setLoading([...loading, orderList[indexMoveItem].id]);
                _orderList[indexMoveItem] = _orderList[indexMoveItem - 1];
                _orderList[indexMoveItem - 1] = item;
                scrollList.current.scrollToIndex({animated: true, index: indexMoveItem - 1});
                setOrderList([..._orderList]);
                setTimeout(() => {
                  _setDriverResort(orderList[indexMoveItem].id, _orderList);
                }, 1000)
                setIndexMoveItem(indexMoveItem - 1);
              }
            }}>
              <Entypo
                  name='arrow-up'
                  size={58}
                  color={Colors.primary}
              />
            </TouchableOpacity>
            <TouchableOpacity onPress={() => {
              if(indexMoveItem !== dataOrder.length - 1) {
                let _orderList = orderList;
                const item = _orderList[indexMoveItem];
                setLoading([...loading, orderList[indexMoveItem].id]);
                _orderList[indexMoveItem] = _orderList[indexMoveItem + 1];
                _orderList[indexMoveItem + 1] = item;
                scrollList.current.scrollToIndex({animated: true, index: indexMoveItem + 1});
                setOrderList([..._orderList]);
                setTimeout(() => {
                  _setDriverResort(orderList[indexMoveItem].id, _orderList);
                }, 1000)
                setIndexMoveItem(indexMoveItem + 1);
              }
            }}>
              <Entypo
                  name='arrow-down'
                  size={58}
                  color={Colors.primary}
              />
            </TouchableOpacity>
          </View>
        </Menu>
        {orderList.length === 0 && (
          <View style={commonStyles.mh20}>
            <Text style={commonStyles.noResult}>{t('common.no_orders')}</Text>
          </View>
        )}
      </View>

      <View style={styles.routeBtnWrapper}>
        <Button
          small
          style={styles.routeBtn}
          text={t('driver.show_route')}
          onPress={() => {
            let _orderList = sortArray();
            NavigationService.navigate('DeliveryRouteScreen', {
              waypoints: _orderList,
            });
          }}
        />
      </View>
    </View>
  );
};

SortableListView.propTypes = {
  data: PropTypes.array,
  _setLoadingVisible: PropTypes.func,
  _driverResort: PropTypes.func,
  loadingVisible: PropTypes.bool,
  loadingResort: PropTypes.bool,
  showNote: PropTypes.bool,
};

export default connect(mapStateToProps, mapDispatchToProps)(SortableListView);

const Row = ({ data, drag, isAddItem, onOpen, loading }) => {
  const _active = new Animated.Value(0);
  const [heightView, setHeightView] = useState(0);
  const { height, width } = useWindowDimensions();
  const { styles } = useStyle();
  const { commonStyles } = driverStyle();

  const {
    id,
    fake_id,
    address,
    shipping_id,
    shipping_name,
    shippingCode,
    status,
    type,
    contact_name,
    contact_phone,
    object,
    customer,
    customer_message,
    note,
    zip,
    city,
    number_of_packages
  } = data;

  const _style = {
    ...Platform.select({
      ios: {
        transform: [
          {
            scale: _active.interpolate({
              inputRange: [0, 1],
              outputRange: [1, 1.1],
            }),
          },
        ],
        shadowRadius: _active.interpolate({
          inputRange: [0, 1],
          outputRange: [2, 10],
        }),
      },

      android: {
        transform: [
          {
            scale: _active.interpolate({
              inputRange: [0, 1],
              outputRange: [1, 1.07],
            }),
          },
        ],
        elevation: _active.interpolate({
          inputRange: [0, 1],
          outputRange: [2, 6],
        }),
      },
    }),
    itemPositionsWrapper: {
      width: 30,
      height: 30,
      justifyContent: 'center',
      alignItems: 'center',
      borderRadius: 50,
      backgroundColor: Colors.lightBlue,
    },
    itemPositions: {
      ...Typography.interRegular,
      fontSize: 14,
      color: Colors.white,
      textAlign: 'center'
    },
    loading: {
      flex: 1,
      width,
      alignItems: 'center',
      justifyContent: 'center',
      position: 'absolute',
      top: 0,
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: Colors.weakGray,
      opacity: .8,
    },
  };

  const getColorAddress = () => {
    let shippingId = shipping_id.slice(2);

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

    return shippingCode === 'LEVBYTE' ? Colors.red : Colors.black;
  }

  const rowBackground = () => isAddItem && {backgroundColor: Colors.activeBg}

  return (
    <ScaleDecorator activeScale={1.05}>
      <Animated.View style={[styles.row, _style, { backgroundColor: Colors.grayBg }, rowBackground()]}>
        {loading.includes(id) && (
            <View style={_style.loading}>
              <ActivityIndicator color={Colors.darkBlue} />
            </View>
        )}
          <View key={id} style={styles.rowInner}>
            <TouchableWithoutFeedback onPressIn={() => {
              if(!loading.includes(id)) drag();
            }}>
              <View
                  style={{
                    ...styles.rowLine,
                    backgroundColor: Colors.gray,
                    height: heightView
                  }}
              />
            </TouchableWithoutFeedback>
            <TouchableOpacity
                style={[commonStyles.itemInner, { width: width - 115 }]}
                onPress={() => {
                  NavigationService.navigate('DriverDeliverScreen', {
                    order: data,
                  });
                }}
                onLongPress={onOpen}
                onLayout={(event) => {
                  let { height } = event.nativeEvent.layout;
                  setHeightView(height);
                }}
            >
              <View style={commonStyles.itemIdWrapper}>
                <Text style={commonStyles.itemId}>#{fake_id || id}</Text>
              </View>
              <View style={{
                ...commonStyles.deliverItemListData,
                width: (note && note !== '') || (customer_message && customer_message !== '') ? '60%' : '70%'
              }}>
                <Text style={commonStyles.itemCustomerAddress}>{customer.name}</Text>
                <Text style={commonStyles.itemCustomerAddress}>{address}</Text>
                <Text style={commonStyles.itemCustomerAddress}>{`${zip} ${city}`}</Text>
                <Text style={{...commonStyles.itemShipping, color: getColorAddress()}}>{shipping_name}</Text>
                <Text style={commonStyles.itemCustomerAddress}>{`${contact_name} ${contact_phone}`}</Text>
                <Text style={commonStyles.itemCustomerAddress}>{object.name}</Text>
              </View>
              <View style={commonStyles.wrapperIcons}>
                {((note && note !== '') || (customer_message && customer_message !== '')) && (
                    <MaterialIcons name="email" size={24} color="#F7C643" style={{ marginRight: 5 }} />
                )}
                <View
                    style={{
                      ..._style.itemPositionsWrapper,
                      backgroundColor: getStatusColor(status),
                      marginRight: 10,
                    }}
                >
                  <Text style={_style.itemPositions}>{number_of_packages}</Text>
                </View>
                <TouchableWithoutFeedback onPressIn={() => {
                  if(!loading.includes(id)) drag();
                }}>
                  <View
                      style={{
                        ..._style.itemPositionsWrapper,
                        backgroundColor: getStatusColor(status),
                      }}
                  >
                    {type === 2 ? (
                        <MaterialCommunityIcons
                            name='keyboard-return'
                            size={24}
                            color='white'
                        />
                    ) : (
                        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
                          <FontAwesome5
                              name="arrows-alt-v"
                              size={18}
                              color="white"
                          />
                        </View>
                    )}
                  </View>
                </TouchableWithoutFeedback>
              </View>
            </TouchableOpacity>
          </View>
      </Animated.View>
    </ScaleDecorator>
  );
};
