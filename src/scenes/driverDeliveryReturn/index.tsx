import React, {useEffect, useRef, useState} from 'react';
import {connect} from 'react-redux';
import PropTypes from 'prop-types';
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    SafeAreaView,
} from 'react-native';
import LocalizationContext from '../../context/LocalizationContext';
import {FontAwesome} from '@expo/vector-icons';

import {deliveryStyle} from '../confirmDelivery/style';
import {Colors} from '../../styles';

import {setLoadingVisible} from '../../actions/common';
import {deliverReceivedByStock} from '../../actions/driver';

import KeyboardAvoidingComponent from '../../components/KeyboardAvoidingComponent';
import Button from '../../components/Button';
import SelectField from "../../components/SelectField";
import {orderStyle} from "../orderItem/style";

const mapStateToProps = (state) => {
    return {
        loadingVisible: state.common.loadingVisible,
        stocks: state.search.stocks,
    };
};

const mapDispatchToProps = (dispatch) => {
    return {
        _setLoadingVisible: (value) => dispatch(setLoadingVisible(value)),
        _deliverReceivedByStock: (value) => dispatch(deliverReceivedByStock(value)),
    };
};

const DriverDeliveryReturnScreen = ({
                                 navigation,
                                 route,
                                 _deliverReceivedByStock,
                                 loadingVisible,
                                 _setLoadingVisible,
                                 stocks,
                             }) => {
    const {styles} = deliveryStyle();
    const {selectDeliverReceivedStyles} = orderStyle();
    const {t} = React.useContext(LocalizationContext);
    const isMountedRef = useRef(null);
    const [stock, setStock] = useState(null);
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

    useEffect(() => {
        isMountedRef.current = true;
        if (isMountedRef.current) {
            if (route.params && route.params.order) {
                setOrder(route.params.order);
            }
        }
        return () => {
            isMountedRef.current = false;
        };
    }, [route]);

    useEffect(() => {
        if (stocks) {
            const defaultStock = stocks.find(item => item.default);
            if (defaultStock !== -1) {
                setStock(defaultStock?.id || null);
            }
        }
    }, [stocks]);

    const confirmDelivery = async () => {
        _setLoadingVisible(true);
        const formData = new FormData();
        formData.append('id', order.id);
        formData.append('lagerId', stock);
        _deliverReceivedByStock(formData);
    };

    const setAvailableStocks = () => {
        const data = [];
        if (stocks?.length > 0) stocks.map(item => data.push({label: item.name, value: item.id}));
        return data;
    }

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
                        <SelectField
                            disabled={!stocks || stocks.length <= 1}
                            style={selectDeliverReceivedStyles}
                            value={stock}
                            onChange={(value) => setStock(value)}
                            items={setAvailableStocks()}
                            placeholder={{
                                label: t('order.select_stock'),
                                color: Colors.placeholderText,
                            }}
                            icon={
                                <View
                                    style={{alignItems: 'center', justifyContent: 'center'}}
                                >
                                    <FontAwesome
                                        name='list'
                                        size={22}
                                        color={Colors.darkGray}
                                    />
                                </View>
                            }
                        />

                        <Button
                            small
                            style={styles.button}
                            disabled={
                                loadingVisible ||
                                !order ||
                                order.id === null ||
                                !stock
                            }
                            text={t('driver_pick.confirm')}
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

DriverDeliveryReturnScreen.propTypes = {
    navigation: PropTypes.object.isRequired,
    route: PropTypes.object.isRequired,
    _setLoadingVisible: PropTypes.func,
    _deliverReceivedByStock: PropTypes.func,
    loadingVisible: PropTypes.bool,
    stocks: PropTypes.array,
};

export default connect(
    mapStateToProps,
    mapDispatchToProps,
)(DriverDeliveryReturnScreen);
