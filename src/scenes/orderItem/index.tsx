import React, {useEffect, useRef, useState} from 'react';
import {connect} from 'react-redux';
import PropTypes from 'prop-types';
import {
    Image,
    Keyboard,
    SafeAreaView,
    ScrollView,
    Text,
    TouchableOpacity,
    TouchableWithoutFeedback, useWindowDimensions,
    View,
} from 'react-native';
import {Entypo, FontAwesome} from '@expo/vector-icons';
import moment from 'moment';
// import Swipeable from 'react-native-swipeable';
import 'moment/locale/sv';
import {EventProvider} from 'react-native-outside-press';

import LocalizationContext from '../../context/LocalizationContext';
import {orderStyle} from './style';
import {Colors} from '../../styles';

import {getData, removeData, storeData} from '../../services/localStorage';

import {confirmOrder, getOrderInfo, reopenOrder} from '../../actions/order';

import KeyboardAvoidingComponent from '../../components/KeyboardAvoidingComponent';
import TextField from '../../components/TextField';
import CheckboxField from '../../components/CheckboxField';
import Button from '../../components/Button';
import AutocompleteInput from "../../components/AutocompleteInput";
import ListOfItemsModal from "../transfersDone/modals/listOfItems";

const mapStateToProps = (state) => {
    return {
        curOrderInfo: state.order.curOrderInfo,
    };
};

const mapDispatchToProps = (dispatch) => {
    return {
        _getOrderInfo: (value) => dispatch(getOrderInfo(value)),
        _confirmOrder: (value) => dispatch(confirmOrder(value)),
        _reopenOrder: (value) => dispatch(reopenOrder(value)),
    };
};

const OrderItemScreen = ({
                             navigation,
                             route,
                             _getOrderInfo,
                             curOrderInfo,
                             _confirmOrder,
                             _reopenOrder,
                         }) => {
    const {width, height} = useWindowDimensions();
    const {styles, selectToolStyles, textInputStyles} = orderStyle();
    const {t} = React.useContext(LocalizationContext);
    const isMountedRef = useRef(null);
    const [isRest, setIsRest] = useState(false);
    const [order, setOrder] = useState<any>({
        id: null,
        date: null,
        object: null,
        customer: null,
        note: null,
        items: null,
        positions: null,
    });
    const [items, setItems] = useState([]);
    const [selectedTool, setSelectedTool] = useState({});
    const [selectedToolsId, setSelectedToolsId] = useState([]);
    const [selectTool, setSelectTool] = useState([]);
    const [selectMaterial, setSelectMaterial] = useState([]);
    const [selectLoan, setSelectLoan] = useState([]);
    const [numberOfPackages, setNumberOfPackages] = useState('');
    const [photo, setPhoto] = useState([]);
    const [isOpenList, setIsOpenList] = useState(false);

    useEffect(() => {
        isMountedRef.current = true;
        if (isMountedRef.current) {
            if (route.params && route.params.order) {
                getInfo(route.params.order);
            }
            if (route.params && route.params.type !== 'search_order_tool') {
                removeData('orderData');
            }
        }
        return () => {
            isMountedRef.current = false;
        };
    }, [route]);

    useEffect(() => {
        isMountedRef.current = true;
        if (isMountedRef.current) {
            let items = [];
            let _curOrderInfo = {...curOrderInfo};
            if (_curOrderInfo.items) {
                _curOrderInfo.items.material = _curOrderInfo.items.material.map(
                    (subItem) => {
                        let value = 0;
                        let status = 'red';
                        if (parseInt(subItem.onStock) >= parseInt(subItem.amount)) {
                            value = parseInt(subItem.amount);
                            status = 'green';
                        } else if (parseInt(subItem.onStock) > 0) {
                            value = parseInt(subItem.onStock);
                            status = 'yellow';
                        }
                        items.push({
                            type: 'material',
                            reservation_id: subItem.reservation_id,
                            amount: value,
                            status,
                        });
                        subItem.value = value;
                        return subItem;
                    },
                );
            }
            if (_curOrderInfo.items) {
                _curOrderInfo.items.loan = _curOrderInfo.items.loan.map((subItem) => {
                    let value = 0;
                    let status = 'red';
                    if (parseInt(subItem.onStock) >= parseInt(subItem.amount)) {
                        value = parseInt(subItem.amount);
                        status = 'green';
                    } else if (parseInt(subItem.onStock) > 0) {
                        value = parseInt(subItem.onStock);
                        status = 'yellow';
                    }
                    items.push({
                        type: 'loan',
                        reservation_id: subItem.reservation_id,
                        amount: value,
                        status,
                    });
                    subItem.value = value;
                    return subItem;
                });
            }
            if (_curOrderInfo.items) {
                _curOrderInfo.items.tooltype = _curOrderInfo.items.tooltype.map(
                    (subItem) => {
                        if (subItem.available) {
                            subItem.available = subItem.available.map((availableItem) => {
                                return {
                                    ...availableItem,
                                    label: `${availableItem.code} - ${availableItem.lager}`,
                                    value: availableItem.id,
                                };
                            });
                        }
                        if (subItem.reservation_id)
                            items.push({
                                type: 'tool',
                                reservation_id: subItem.reservation_id,
                                tool_id: null,
                                status: 'gray',
                            });

                        subItem.value = null;
                        return subItem;
                    },
                );
            }

            setToolByQrcode(_curOrderInfo, items);
            if (_curOrderInfo?.number_of_packages) setNumberOfPackages(_curOrderInfo.number_of_packages.toString());
        }
        return () => {
            isMountedRef.current = false;
        };
    }, [curOrderInfo]);

    useEffect(() => {
        isMountedRef.current = true;
        if (isMountedRef.current) {
            if (+order.status === 0) {
                navigation.navigate('SellerOrderItemScreen');
            }
            if (+order?.id != 0 && +order.status === 1 && !order.initialized) {
                initToolType(order);
                setOrder(prevOrder => ({...prevOrder, initialized: true}));
            }
        }

        return () => {
            isMountedRef.current = false;
        };
    }, [order]);

    const isReadyScreen = () => +order.status !== 2 && order.status !== 4;
    const isDeliveredOrder = () => +order.status === 2 && order.status !== 4;

    const setToolByQrcode = (orderData, itemData) => {
        const qrcode = route.params.code;
        let matched = false;
        let notFound = true;
        let selectedData = selectedTool;

        if (route.params.type !== 'search_order_tool' || !orderData.items) {
            setOrder(orderData);
            setItems(itemData);
            return;
        }

        getData('orderData').then((result) => {
            let data = JSON.parse(result);
            if (data) {
                if (data.items) {
                    itemData = data.items;
                }
                if (data.order) {
                    orderData = data.order;
                }
                if (data.selectedTool) {
                    selectedData = data.selectedTool;
                }
                if (data.isRest) {
                    setIsRest(data.isRest);
                }
            }

            if (qrcode) {
                orderData.items.tooltype = orderData.items.tooltype.map((item) => {
                    let _matched = null;
                    item.available = item.available.map((subItem) => {
                        if (subItem.qr_code === qrcode || subItem.qr_map === qrcode) {
                            if (item.value === subItem.id) {
                                if (!matched) {
                                    _matched = subItem.id;
                                    matched = true;
                                }
                            }
                            if (item.value == null) {
                                if (!matched) {
                                    _matched = subItem.id;
                                    matched = true;
                                }
                            }
                            notFound = false;
                        }
                        return subItem;
                    });

                    if (_matched) {
                        if (item.value === _matched) {
                            item.value = null;
                        } else {
                            item.value = _matched;
                        }

                        let _selectedTool = {...selectedData};
                        if (_selectedTool[_matched]) {
                            delete _selectedTool[_matched];
                        } else {
                            _selectedTool[_matched] = item.reservation_id;
                        }

                        itemData = itemData.map((_item) => {
                            if (_item.reservation_id === item.reservation_id) {
                                if (_item.tool_id === _matched) {
                                    _item.status = 'gray';
                                    _item.tool_id = null;
                                } else {
                                    _item.status = 'green';
                                    _item.tool_id = _matched;
                                }
                            }
                            return _item;
                        });
                    }

                    return item;
                });

                if (!matched) {
                    if (notFound) {
                        alert(t('common.not_found'));
                    } else {
                        alert(t('order.all_types_attached'));
                    }
                }
            }

            setOrder(orderData);
            setItems(itemData);
        });
    };

    const getSuccessItemCount = () => {
        let _items = items.filter((_item) => {
            return _item.status === 'green';
        });
        return _items.length;
    };

    const isOrderCorrect = () => {
        let successItemCount = getSuccessItemCount();
        if (successItemCount === items.length) {
            return true;
        }
        if (isRest) {
            let _items = items.filter((_item) => {
                return (
                    _item.type !== 'tool' &&
                    _item.status === 'red' &&
                    parseInt(_item.amount) !== 0
                );
            });
            return _items.length === 0;
        }
        return false;
    };

    const getIconColor = (reservation_id) => {
        let item = items.find((_item) => _item.reservation_id === reservation_id);

        if (!item) {
            return Colors.orange;
        }

        return Colors[item.status];
    };

    const getInfo = (order) => {
        const formData = new FormData();
        formData.append('id', order.id);
        _getOrderInfo(formData);
    };
    // problem where not enough
    const getAvailableToolList = (tool) => {
        return tool.available
            ? tool.available.filter((availableItem) => {
                const alreadySelected = selectedToolsId.some(
                    item => item.id === availableItem.value
                );
                return !alreadySelected;
            })
            : [];
    };

    const getToolList = (order) => {
        if (order.items.tooltype) {
            return order.items.tooltype.map((tool, index) => {
                return (
                        <View key={'key_' + tool.id + index} style={{
                            ...styles.toolItemSwipe,
                            backgroundColor: isSelectTool(tool.reservation_id) ? Colors.activeBg : Colors.grayBg
                        }}>
                            <View style={styles.toolData}>
                                <CheckboxField
                                    style={styles.checkbox}
                                    wrapperStyle={[styles.checkboxWrapper, {flexDirection: 'column', marginRight: 10}]}
                                    labelStyle={{fontSize: 12}}
                                    value={isSelectTool(tool.reservation_id)}
                                    label={t('common.selected')}
                                    onChange={() => addTool(tool.reservation_id)}
                                />

                                <View>
                                    <Text style={styles.toolName}>{tool.name}</Text>

                                    <Text>
                                        {t('order.shelf')} : {tool.shelfName}
                                    </Text>

                                    { tool?.shelf2Name?.length !== '' && tool?.shelf2Name?.length !== null && tool?.shelf2Name?.length !== undefined && tool?.shelf2Name?.length !== 0 &&
                                        <Text>{t('order.shelf')} #2: {tool?.shelf2Name}</Text>
                                    }

                                    <AutocompleteInput
                                        items={getAvailableToolList(tool)}
                                        width={width - 120}
                                        placeholder={t('order.select_tool')}
                                        initValue={getLabelTool(tool.available, tool.reservation_id)}
                                        onItemSelect={(item) => {
                                            setSelectedToolsId(prevState => {
                                                const index = prevState.findIndex(item => item.reservationId === tool.reservation_id);

                                                if (index > -1) {
                                                    return [
                                                        ...prevState.slice(0, index),
                                                        {reservationId: tool.reservation_id, id: item.id},
                                                        ...prevState.slice(index + 1),
                                                    ];
                                                }
                                                return [...prevState, {
                                                    reservationId: tool.reservation_id,
                                                    id: item.id
                                                }];
                                            });
                                            setAvailableTool(tool.reservation_id, item.id);
                                        }}
                                        onChange={(value) => {
                                            if (value.length === 0) {
                                                setAvailableTool(tool.reservation_id, undefined);
                                            }
                                        }}
                                    />
                                </View>
                            </View>
                        </View>
                );
            });
        }
    };

    const getLabelTool = (tools, reservationId) => {
        const selectedToolInfo = selectedToolsId.find(item => item.reservationId === reservationId);
        if (selectedToolInfo) {
            const tool = tools.find(item => item.id === selectedToolInfo.id);
            if (tool) return `${tool.code} - ${tool.lager}`;
        }

        const tool = tools.find(item => item.selected);
        if (tool) return `${tool.code} - ${tool.lager}`;

        return '';
    };

    const getMaterialList = (order) => {
        if (order.items.material) {
            return order.items.material.map((material, index) => {
                return (
                        <View
                            style={{
                                ...styles.toolItemSwipe,
                                backgroundColor: isSelectMaterial(material.reservation_id) ? Colors.activeBg : Colors.grayBg
                            }}>
                            <View style={styles.toolData}>
                                <CheckboxField
                                    style={styles.checkbox}
                                    wrapperStyle={[styles.checkboxWrapper, {flexDirection: 'column', marginRight: 10}]}
                                    labelStyle={{fontSize: 12}}
                                    value={isSelectMaterial(material.reservation_id)}
                                    label={t('common.selected')}
                                    onChange={() => addMaterial(material.reservation_id)}
                                />
                                <View style={styles.toolInfo}>
                                    <Text style={styles.toolName}>{material.name}</Text>
                                    <View style={styles.materialInfo}>
                                        <View style={{flexDirection: 'row'}}>
                                            <Text style={styles.countInfo}>
                                                {t('order.amount')}: {parseInt(material.amount)}
                                            </Text>
                                            <Text style={styles.countInfo}>
                                                {t('order.lager')}: {parseInt(material.onStock)}
                                            </Text>
                                        </View>
                                        <Text>
                                            {t('order.shelf')} : {material.shelfName}
                                        </Text>
                                        { material?.shelf2Name?.length !== '' && material?.shelf2Name?.length !== null && material?.shelf2Name?.length !== undefined && material?.shelf2Name?.length !== 0 &&
                                            <Text style={{paddingBottom: 5}}>{t('order.shelf')} #2: {material?.shelf2Name}</Text>
                                        }
                                    </View>
                                </View>
                            </View>
                            <View>
                                <View style={{alignItems: 'flex-end', paddingBottom: 5}}>
                                    <FontAwesome name="circle" size={16} color={getIconColor(material.reservation_id)}/>
                                </View>
                                {isReadyScreen() ? (
                                    <TextField
                                        type='number'
                                        style={textInputStyles}
                                        width={50}
                                        value={material.value.toString()}
                                        onChange={(value) => {
                                            setMaterialAmount(material.reservation_id, value);
                                        }}
                                        onEndEditing={(event) => {
                                            if (event.nativeEvent.text === '') {
                                                setMaterialAmount(material.reservation_id, 0);
                                            }
                                        }}
                                    />
                                ) : (
                                    <Text>{material.value.toString()}</Text>
                                )}
                            </View>
                        </View>
                );
            });
        }
    };

    const getToolsList = (order) => {
        if (order.items.tool) {
            return order.items.tool.map((tool, index) => {
                return (
                        <View
                            style={{
                                ...styles.toolItemSwipe,
                                backgroundColor: isSelectMaterial(tool.reservation_id) ? Colors.activeBg : Colors.grayBg
                            }}>
                            <View style={styles.toolData}>
                                <CheckboxField
                                    style={styles.checkbox}
                                    wrapperStyle={[styles.checkboxWrapper, {flexDirection: 'column', marginRight: 10}]}
                                    labelStyle={{fontSize: 12}}
                                    value={isSelectMaterial(tool.reservation_id)}
                                    label={t('common.selected')}
                                    onChange={() => addMaterial(tool.reservation_id)}
                                />
                                <View style={styles.toolInfo}>
                                    <Text style={styles.toolName}>{tool.name}</Text>
                                    <View style={styles.materialInfo}>
                                        <Text>
                                            {t('order.shelf')} : {tool.shelfName}
                                        </Text>
                                        { tool?.shelf2Name?.length !== '' && tool?.shelf2Name?.length !== null && tool?.shelf2Name?.length !== undefined && tool?.shelf2Name?.length !== 0 &&
                                            <Text style={{paddingBottom: 5}}>{t('order.shelf')} #2: {tool?.shelf2Name}</Text>
                                        }
                                    </View>
                                </View>
                            </View>
                            <View>
                                <View style={{alignItems: 'flex-end', paddingBottom: 5}}>
                                    <FontAwesome name="circle" size={16} color={getIconColor(tool.reservation_id)}/>
                                </View>
                                {isReadyScreen() ? (
                                    <TextField
                                        type='number'
                                        style={textInputStyles}
                                        width={50}
                                        value={tool.value.toString()}
                                        onChange={(value) => {
                                            setMaterialAmount(tool.reservation_id, value);
                                        }}
                                        onEndEditing={(event) => {
                                            if (event.nativeEvent.text === '') {
                                                setMaterialAmount(tool.reservation_id, 0);
                                            }
                                        }}
                                    />
                                ) : (
                                    <Text>{tool?.value?.toString()}</Text>
                                )}
                            </View>
                        </View>
                );
            });
        }
    };

    const getLoanList = (order) => {
        if (order.items.loan) {
            return order.items.loan.map((loan, index) => {
                return (
                        <View
                            style={{
                                ...styles.toolItemSwipe,
                                backgroundColor: isSelectLoan(loan.reservation_id) ? Colors.activeBg : Colors.grayBg
                            }}>
                            <View style={styles.toolData}>
                                <CheckboxField
                                    style={styles.checkbox}
                                    wrapperStyle={[styles.checkboxWrapper, {flexDirection: 'column', marginRight: 10}]}
                                    labelStyle={{fontSize: 12}}
                                    value={isSelectLoan(loan.reservation_id)}
                                    label={t('common.selected')}
                                    onChange={() => addLoan(loan.reservation_id)}
                                />
                                <View>
                                    <Text style={styles.toolName}>{loan.name}</Text>
                                    <View style={styles.materialInfo}>
                                        <View style={{flexDirection: 'row'}}>
                                            <Text style={styles.countInfo}>
                                                {t('order.amount')}: {parseInt(loan.amount)}
                                            </Text>
                                            <Text style={styles.countInfo}>
                                                {t('order.lager')}: {parseInt(loan.onStock)}
                                            </Text>
                                        </View>
                                        <Text style={styles.countInfo}>
                                            {t('order.shelf')} : {loan.shelfName ? loan.shelfName : '-'}
                                        </Text>
                                        { loan?.shelf2Name?.length !== '' && loan?.shelf2Name?.length !== null && loan?.shelf2Name?.length !== undefined && loan?.shelf2Name?.length !== 0 &&
                                            <Text style={styles.countInfo}>{t('order.shelf')} #2: {loan?.shelf2Name}</Text>
                                        }
                                    </View>
                                </View>
                            </View>
                            <View>
                                <View style={{alignItems: 'flex-end', paddingBottom: 5}}>
                                    <FontAwesome name="circle" size={16} color={getIconColor(loan.reservation_id)}/>
                                </View>
                                {isReadyScreen() ? (
                                    <TextField
                                        type='number'
                                        style={textInputStyles}
                                        width={50}
                                        value={loan.value.toString()}
                                        onChange={(value) => {
                                            setLoanAmount(loan.reservation_id, value);
                                        }}
                                        onEndEditing={(event) => {
                                            if (event.nativeEvent.text === '') {
                                                setLoanAmount(loan.reservation_id, 0);
                                            }
                                        }}
                                    />
                                ) : (
                                    <Text>{loan.value.toString()}</Text>
                                )}
                            </View>
                        </View>
                );
            });
        }
    };

    const setLoanAmount = (loan_id, value) => {
        let _curOrderInfo = {...order};
        if (_curOrderInfo.items) {
            _curOrderInfo.items.loan = _curOrderInfo.items.loan.map((subItem) => {
                if (subItem.reservation_id === loan_id) {
                    let status = 'red';
                    subItem.value = value;

                    if (
                        parseInt(subItem.onStock) >= value &&
                        value >= parseInt(subItem.amount)
                    ) {
                        status = 'green';
                    }

                    if (
                        parseInt(subItem.onStock) >= value &&
                        value < parseInt(subItem.amount) &&
                        value != 0
                    ) {
                        status = 'yellow';
                    }

                    if (
                        value > parseInt(subItem.onStock) ||
                        value > parseInt(subItem.amount) ||
                        value == 0
                    ) {
                        status = 'red';
                    }

                    let _items = [...items];
                    _items = _items.map((_item) => {
                        if (_item.reservation_id === loan_id) {
                            _item.status = status;
                            _item.amount = value;
                        }
                        return _item;
                    });
                    setItems(items);
                }
                return subItem;
            });
        }

        setOrder(_curOrderInfo);
    };

    const setMaterialAmount = (material_id, value) => {
        let _curOrderInfo = {...order};
        if (_curOrderInfo.items) {
            _curOrderInfo.items.material = _curOrderInfo.items.material.map(
                (subItem) => {
                    let status = 'red';
                    if (subItem.reservation_id === material_id) {
                        subItem.value = value;

                        if (
                            parseInt(subItem.onStock) >= value &&
                            value >= parseInt(subItem.amount)
                        ) {
                            status = 'green';
                        }

                        if (
                            parseInt(subItem.onStock) >= value &&
                            value < parseInt(subItem.amount) &&
                            value != 0
                        ) {
                            status = 'yellow';
                        }

                        if (
                            value > parseInt(subItem.onStock) ||
                            value > parseInt(subItem.amount) ||
                            value === 0
                        ) {
                            status = 'red';
                        }

                        let _items = [...items];
                        _items = _items.map((_item) => {
                            if (_item.reservation_id === material_id) {
                                _item.status = status;
                                _item.amount = value;
                            }
                            return _item;
                        });
                        setItems(items);
                    }
                    return subItem;
                },
            );
        }

        setOrder(_curOrderInfo);
    };

    const setAvailableTool = (tool_id, value) => {
        let _curOrderInfo = {...order};
        let _selectedTool = {...selectedTool};
        let _items = [...items];

        if (_curOrderInfo.items) {
            console.log(_curOrderInfo.items.tooltype[0].available);
            _curOrderInfo.items.tooltype = _curOrderInfo.items.tooltype.map(
                (subItem) => {
                    if (subItem.reservation_id === tool_id) {
                        subItem.value = value;

                        if (selectedTool[value] !== subItem.reservation_id) {
                            _selectedTool[value] = subItem.reservation_id;
                        }

                        if (value) {
                            let tool = subItem.available.find((data) => data.id === value);
                            subItem.shelfName = tool ? tool.shelfName : '';
                            subItem.shelf2Name = tool ? tool?.shelf2Name : '';
                        }

                        _items = _items.map((_item) => {
                            if (_item.reservation_id === subItem.reservation_id) {
                                _item.status = value ? 'green' : 'gray';
                                _item.tool_id = value;
                            }
                            return _item;
                        });
                    }
                    return {...subItem};
                },
            );

            setSelectedTool(_selectedTool);
            setItems(_items);
            setOrder(_curOrderInfo);
        }
    };

    const initToolType = (_curOrderInfo) => {
        let _items = [...items];
        let usedTools = [];

        if (_curOrderInfo.status === 1 && _curOrderInfo.items) {
            _curOrderInfo.items.tooltype = _curOrderInfo.items.tooltype.map(subItem => {
                let shelfName = '';

                if (subItem.available.length !== 0) {
                    let currentTool = subItem.available.find(item =>
                        item.selected && !usedTools.includes(item.id)
                    );

                    if (currentTool) {
                        usedTools.push(currentTool.id);

                        shelfName = currentTool.shelfName;

                        setSelectedToolsId(prevState => {
                            const index = prevState.findIndex(item => item.reservationId === subItem.reservation_id);

                            if (index > -1) {
                                return [
                                    ...prevState.slice(0, index),
                                    {reservationId: subItem.reservation_id, id: currentTool.id},
                                    ...prevState.slice(index + 1),
                                ];
                            }
                            return [...prevState, {reservationId: subItem.reservation_id, id: currentTool.id}];
                        });

                        subItem.value = currentTool.id;

                        let _selectedTool = {};

                        Object.keys(selectedTool).filter(key => {
                            if (selectedTool[key] !== subItem.reservation_id) {
                                _selectedTool[key] = selectedTool[key];
                            }
                            return key;
                        });

                        _selectedTool[currentTool.id] = subItem.reservation_id;
                        setSelectedTool(_selectedTool);

                        _items = _items.map(_item => {
                            if (_item.reservation_id === subItem.reservation_id) {
                                _item.status = currentTool.id ? 'green' : 'gray';
                                _item.tool_id = currentTool.id;
                            }
                            return _item;
                        });
                    }
                }

                return {...subItem, shelfName};
            });

            setItems(_items);
            setOrder(_curOrderInfo);
        }
    }

    const confirmOrder = () => {
        let _items = items.filter((item) => {
            return (
                (item.type !== 'tool' && item.amount != 0) ||
                (item.type === 'tool' && item.tool_id !== null)
            );
        });

        let successItemCount = getSuccessItemCount();

        const formData = new FormData();
        formData.append('id', order.id);
        formData.append('items', JSON.stringify(_items));
        formData.append(
            'rest',
            isRest && successItemCount !== items.length ? '1' : '0',
        );
        formData.append('number_of_packages', numberOfPackages);
        if (photo && photo.length > 0) {
            photo.forEach((item) => {
                let _value = 'data:image/png;base64,' + item.toString();
                formData.append('photo[]', _value);
            });
        }
        _confirmOrder(formData);
    };

    const openScanCode = () => {
        storeData(
            'orderData',
            JSON.stringify({
                order,
                items,
                selectedTool,
                isRest,
            }),
        );

        navigation.navigate('QRCodeScannerScreen', {
            type: 'search_order_tool',
            order: order.id,
        });
    };

    const reopen = () => {
        const formData = new FormData();

        formData.append('id', order.id);
        // navigate to SellerOrderItemScreen if 200
        _reopenOrder(formData);
    };

    const isSelectMaterial = (id) => selectMaterial.findIndex((item) => item === id) !== -1;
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
    const isSelectLoan = (id) => selectLoan.findIndex((item) => item === id) !== -1;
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
    const isSelectTool = (id) => selectTool.findIndex((item) => item === id) !== -1;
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
    const onSavePhoto = (item) => {
        setPhoto([...photo, item]);
    };
    const onSavePhotoFromGallery = (items) => {
        setPhoto([...items]);
    };
    const isJSON = (str) => {
        if (typeof str !== 'string') return false;
        try {
            JSON.parse(str);
            return true;
        } catch (e) {
            return false;
        }
    };

    const isHideRest = () => {
        const hasShelvesList = curOrderInfo?.shelves_list && isJSON(curOrderInfo?.shelves_list);
        const shelvesList = hasShelvesList ? JSON.parse(curOrderInfo?.shelves_list) : [];

        return (hasShelvesList && shelvesList.length > 0) ||
            (curOrderInfo?.items &&
                curOrderInfo.items.material.length === 0 &&
                curOrderInfo.items.loan.length === 0 &&
                curOrderInfo.items.tooltype.length > 0);
    };

    return (
        <KeyboardAvoidingComponent>
            <EventProvider>
                <ListOfItemsModal
                    t={t}
                    open={isOpenList}
                    items={order?.clothAggregated}
                    setOpen={() => setIsOpenList(false)}
                />
                <SafeAreaView style={styles.container}>
                    <View style={styles.headerNav}>
                        <TouchableOpacity
                            style={styles.headerBtn}
                            onPress={() => {
                                navigation.navigate('OrderListScreen');
                            }}
                        >
                            <FontAwesome name='arrow-left' size={34} color={Colors.darkGray}/>
                        </TouchableOpacity>
                        {isReadyScreen() && (
                            <View style={{flexDirection: 'row'}}>
                                <TouchableOpacity
                                    style={[styles.headerBtn, {marginRight: 10}]}
                                    disabled={order.status !== 1}
                                    onPress={() => {
                                        if (order.status === 1) {
                                            navigation.navigate('EditOrderScreen', {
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
                                            order.status !== 1 ? Colors.lightGray : Colors.darkGray
                                        }
                                    />
                                </TouchableOpacity>
                                <TouchableOpacity
                                    style={[styles.headerBtn, {marginRight: 10, paddingHorizontal: 5}]}
                                    onPress={() => {
                                        navigation.navigate('ViewsPhotosScreen', {
                                            onSavePhotoFromGallery, order, photo
                                        });
                                    }}
                                >
                                    <Image source={require('../../assets/images/galleryIcon.png')}
                                           style={{width: 40, height: 34}}/>
                                </TouchableOpacity>
                                {order.items?.clothes?.length <= 0 && (
                                    <TouchableOpacity
                                        style={styles.headerBtn}
                                        onPress={() => {
                                            openScanCode();
                                        }}
                                    >
                                        <FontAwesome name='qrcode' size={34} color={Colors.darkGray}/>
                                    </TouchableOpacity>
                                )}
                            </View>
                        )}
                        {order.status !== 1 && (
                            <TouchableOpacity
                                style={[styles.headerBtn, {marginRight: 10, paddingHorizontal: 5}]}
                                onPress={() => {
                                    navigation.navigate('ViewsPhotosScreen', {
                                        onSavePhotoFromGallery, order, photo
                                    });
                                }}
                            >
                                <Image source={require('../../assets/images/galleryIcon.png')}
                                       style={{width: 40, height: 34}}/>
                            </TouchableOpacity>
                        )}
                    </View>

                    {order && order.id !== null && order.object && (
                        <View>
                            <View style={styles.headerBar}>
                                <Text style={styles.headerTitle}>
                                    {t('order.title')} # {order.fake_id || order.id}
                                </Text>
                                <Text>{moment(order.date).format('YY-MM-DD')}</Text>
                            </View>

                            <View style={styles.headerInfo}>
                                <View style={styles.objectData}>
                                    <Text
                                        style={styles.objectTitle}
                                    >{`${order.object.code} - ${order.object.name}`}</Text>
                                    <Text style={styles.customerName}>{order.customer.name}</Text>
                                </View>

                                <View style={styles.headerSteps}>
                                    <View style={[styles.headerStep, {marginRight: 5}]}>
                                        <Text style={[styles.headerStepText, {color: Colors.red}]}>
                                            {items.length - getSuccessItemCount()}
                                        </Text>
                                    </View>
                                    <View style={styles.headerStep}>
                                        <Text style={styles.headerStepText}>{order.positions}</Text>
                                    </View>
                                </View>
                            </View>

                            <ScrollView style={styles.list} bounces={false}>
                                <View style={styles.content}>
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


                                    {order.items.tooltype.length > 0 && (
                                        <View style={styles.itemWidth}>
                                            <Text style={styles.itemTitle}>{t('common.tool')}</Text>
                                            <View>{getToolList(order)}</View>
                                        </View>
                                    )}

                                    {(order?.items?.tool?.length > 0 && order.status === 2) && (
                                        <View style={styles.itemWidth}>
                                            <Text style={styles.itemTitle}>{t('common.tool')}</Text>
                                            <View>{getToolsList(order)}</View>
                                        </View>
                                    )}

                                    {order.items.material.length > 0 && (
                                        <View style={styles.itemWidth}>
                                            <Text style={styles.itemTitle}>{t('common.material')}</Text>
                                            <View>{getMaterialList(order)}</View>
                                        </View>
                                    )}

                                    {order.items.loan.length > 0 && (
                                        <View style={styles.itemWidth}>
                                            <Text style={styles.itemTitle}>{t('common.loan')}</Text>
                                            <View>{getLoanList(order)}</View>
                                        </View>
                                    )}

                                    {order?.shelves_list && JSON.parse(order?.shelves_list)?.length > 0 && JSON.parse(order?.shelves_list).map((item, index) => (
                                        <View key={index} style={{...styles.toolItemSwipe, alignItems: 'center', paddingTop: 25}}>
                                            <Text
                                                style={{
                                                    ...styles.itemTitle,
                                                    fontWeight: '700',
                                                }}>{`${t('clothes.package')} #${index + 1}`}</Text>
                                            <Text style={styles.itemTitle}>
                                                {item?.label && (
                                                    <>
                                                        {`${t('clothes.shelf')}: `}
                                                        <Text
                                                            style={{
                                                                ...styles.itemTitle,
                                                                fontWeight: '700'
                                                            }}>{item.label}</Text>
                                                    </>
                                                )}
                                            </Text>
                                        </View>
                                    ))}
                                    {order?.shelves_list && JSON.parse(order?.shelves_list)?.length > 0 && (
                                        <TouchableOpacity onPress={() => setIsOpenList(true)}>
                                            <View style={{
                                                ...styles.toolItem,
                                                justifyContent: 'space-between',
                                                flexDirection: 'row',
                                                alignItems: 'center'
                                            }}>
                                                <View
                                                    style={{...styles.btnOrderRow, flexDirection: 'row', paddingTop: 15}}>
                                                    <Image
                                                        source={require('../../assets/images/clothes/transfersDoneProduct.png')}
                                                        style={{
                                                            width: 18,
                                                            height: 18,
                                                            resizeMode: 'contain',
                                                            marginRight: 10
                                                        }}/>
                                                    <Text
                                                        style={{
                                                            ...styles.itemTitle,
                                                            textDecorationLine: 'none'
                                                        }}>
                                                        <>
                                                            {`${t('clothes.listOfItems')}: `}
                                                            <Text
                                                                style={{...styles.itemTitle, fontWeight: '700'}}>{Object.keys(order?.clothAggregated)?.length || '0'}</Text>
                                                        </>
                                                    </Text>
                                                </View>
                                                <Image
                                                    source={require('../../assets/images/clothes/arrowRight.png')}
                                                    style={{
                                                        width: 18,
                                                        height: 18,
                                                        resizeMode: 'contain',
                                                        marginRight: 10
                                                    }}/>
                                            </View>
                                        </TouchableOpacity>
                                    )}

                                    <TextField
                                        value={numberOfPackages}
                                        placeholder={t('order.antalKoli')}
                                        type='number'
                                        onChange={(value) => setNumberOfPackages(value)}
                                        icon={() =>
                                            <View style={{height: 20, justifyContent: 'center'}}>
                                                <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
                                                    <Image source={require('../../assets/images/checkIcon.png')}
                                                           width={25}
                                                           height={25}
                                                           resizeMode='contain'
                                                    />
                                                </TouchableWithoutFeedback>
                                            </View>
                                        }
                                    />

                                    {isReadyScreen() ? (
                                        <View style={styles.footerAction}>
                                            <Button
                                                small
                                                style={isHideRest() ? styles.btnOrderRowWithoutRest : styles.btnOrderRow}
                                                text={t('order.takePicture')}
                                                onPress={() => {
                                                    navigation.navigate('PhotoDeliveryScreen', {
                                                        onSavePhoto
                                                    });
                                                }}
                                            />

                                            <Button
                                                small
                                                disabled={!isOrderCorrect() || !numberOfPackages || parseInt(numberOfPackages) < 1}
                                                style={isHideRest() ? styles.btnOrderRowWithoutRest : styles.btnOrderRow}
                                                text={t('order.btn_text')}
                                                onPress={() => {
                                                    confirmOrder();
                                                }}
                                            />

                                            {!isHideRest() && (
                                                <CheckboxField
                                                    disabled={getSuccessItemCount() === items.length}
                                                    style={styles.checkbox}
                                                    wrapperStyle={styles.checkboxWrapper}
                                                    value={isRest}
                                                    label={t('order.rest')}
                                                    onChange={() => {
                                                        setIsRest(!isRest);
                                                    }}
                                                />
                                            )}
                                        </View>
                                    ) : isDeliveredOrder() ? (
                                        <View style={styles.footerAction}>
                                            <Button
                                                small
                                                style={styles.btnReopen}
                                                text={t('common.reopen')}
                                                onPress={() => {
                                                    reopen();
                                                }}
                                            />
                                        </View>
                                    ) : <View style={styles.footerAction}/>}
                                    <Button
                                        small
                                        style={{...styles.button, marginTop: 0}}
                                        disabled={!order || order.id === null}
                                        text={t('common.showHistory')}
                                        onPress={() => navigation.navigate('OrderHistoryScreen', {
                                            orderId: order.id,
                                        })}
                                    />
                                </View>
                            </ScrollView>
                        </View>
                    )}
                </SafeAreaView>
            </EventProvider>
        </KeyboardAvoidingComponent>
    );
};

OrderItemScreen.propTypes = {
    navigation: PropTypes.object.isRequired,
    route: PropTypes.object.isRequired,
    _getOrderList: PropTypes.func,
    _confirmOrder: PropTypes.func,
    curOrderInfo: PropTypes.object,
    _reopenOrder: PropTypes.func,
};

export default connect(mapStateToProps, mapDispatchToProps)(OrderItemScreen);
