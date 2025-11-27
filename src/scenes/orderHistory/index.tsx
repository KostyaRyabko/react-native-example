import React, {useEffect, useRef, useState} from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import {View, Text, SafeAreaView, FlatList, TouchableOpacity} from 'react-native';

import { setLoadingVisible } from '../../actions/common';
import { getHistoryOrder } from "../../actions/order";

import * as NavigationService from './../../services/NavigationService';
import LocalizationContext from './../../context/LocalizationContext';
import {useStyle} from './style';
import {Colors} from './../../styles';
import moment from 'moment';
import {Entypo} from "@expo/vector-icons";
import {driverStyle} from "../driver/style";

const mapStateToProps = (state) => {
    return {
        loadingVisible: state.common.loadingVisible,
        orderHistory: state.order.orderHistory,
    };
};

const mapDispatchToProps = (dispatch) => {
    return {
        _getHistoryOrder: (value) => dispatch(getHistoryOrder(value)),
        _setLoadingVisible: (value) => dispatch(setLoadingVisible(value)),
    };
};

const OrderHistoryScreen = ({
    navigation,
    route,
    _getHistoryOrder,
    orderHistory,
    _setLoadingVisible,
}) => {
    const { commonStyles } = driverStyle();
    const { styles } = useStyle();
    const { t } = React.useContext(LocalizationContext);
    const isMountedRef = useRef(null);

    useEffect(() => {
        isMountedRef.current = true;
        if (isMountedRef.current) {
            if (route.params && route.params.orderId) {
                getHistory(route.params.orderId);
            }
        }
        return () => {
            isMountedRef.current = false;
        };
    }, [route]);

    const getHistory = (id) => {
        const formData = new FormData();
        formData.append("orderId", id);
        _getHistoryOrder(formData);
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.headerNav}>
                <TouchableOpacity
                    style={styles.headerBtn}
                    onPress={() => navigation.goBack()}
                >
                    <Entypo
                        name='chevron-thin-left'
                        size={34}
                        color={Colors.primary}
                    />
                </TouchableOpacity>
                <Text style={styles.headerId}>{t('common.history')}</Text>
                <View style={{
                        ...commonStyles.itemPositionsWrapper,
                        backgroundColor: "transparent",
                    }}>
                    <Text style={commonStyles.itemPositions}/>
                </View>
            </View>
            <View style={styles.contentWrapper}>
                <FlatList
                    bounces={false}
                    data={orderHistory}
                    ListEmptyComponent={
                        <View style={styles.mh20}>
                            <Text style={styles.noResult}>{t('common.no_logs')}</Text>
                        </View>
                    }
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => {
                        return (
                            <View
                                key={item.id}
                            >
                                <View style={styles.itemRow}>
                                    <View style={styles.itemIdWrapper}>
                                        <Text style={styles.itemId}>{moment(item.date).format("DD.MM")}</Text>
                                    </View>
                                    <View style={styles.itemIdWrapper}>
                                        <Text style={styles.itemId}>{moment(item.date).format("HH:mm")}</Text>
                                    </View>
                                    <View style={styles.itemMessageWrapper}>
                                        <Text style={styles.message}>{item.message}</Text>
                                    </View>
                                    <View style={styles.itemUserWrapper}>
                                        <Text style={styles.user}>{item.user.name}</Text>
                                    </View>
                                </View>
                            </View>
                        );
                    }}
                />
            </View>
        </SafeAreaView>
    );
};

OrderHistoryScreen.propTypes = {
    navigation: PropTypes.object.isRequired,
    route: PropTypes.object.isRequired,
    orderHistory: PropTypes.array,
    _setLoadingVisible: PropTypes.func,
    _getHistoryOrder: PropTypes.func,
    loadingVisible: PropTypes.bool,
};

export default connect(mapStateToProps, mapDispatchToProps)(OrderHistoryScreen);
