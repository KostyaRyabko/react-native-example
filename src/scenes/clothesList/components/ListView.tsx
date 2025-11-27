import React, {useState, useRef, useEffect, useCallback} from 'react';
import PropTypes from 'prop-types';
import {connect} from 'react-redux';
import {View, Text, FlatList, RefreshControl, Image} from 'react-native';

import * as NavigationService from '../../../services/NavigationService';
import {setLoadingVisible} from '../../../actions/common';
import ClothesListItem from '../../../components/ClothesListItem.component';
import Tabs from '../../../components/TabsClothes.component';
import TabsTransfers from '../../../components/TabsTransfers.component';
import {getClothesList, getTransfersList} from '../../../actions/clothes';
import {getDeliveredOrders} from '../../../selectors';

import LocalizationContext from '../../../context/LocalizationContext';
import {orderListStyle} from '../style';

const mapDispatchToProps = (dispatch) => {
    return {
        _setLoadingVisible: (value) => dispatch(setLoadingVisible(value)),
        _getClothesList: (value) => dispatch(getClothesList(value)),
        _getTransfersList: (value) => dispatch(getTransfersList(value)),
    };
};

const mapStateToProps = (state) => {
    return {
        deliveredOrders: getDeliveredOrders(state),
    };
};

const iconsSubTab = {
    new: require('../../../assets/images/clothes/transfersNewTab.png'),
    ordered: require('../../../assets/images/clothes/transfersOrderedTab.png'),
    delivered: require('../../../assets/images/clothes/transfersDeliveredTab.png'),
    picking: require('../../../assets/images/clothes/picking.png'),
    inPrinting: require('../../../assets/images/clothes/inPrinting.png'),
    transfersDone: require('../../../assets/images/clothes/restorders.png'),
    notEnoughProducts: require('../../../assets/images/clothes/notEnough.png'),
    restorders: require('../../../assets/images/clothes/restorders.png'),
};

const ListView = ({
                      transfersList,
                      clothesList,
                      _setLoadingVisible,
                      _getClothesList,
                      _getTransfersList,
                  }) => {
    const {styles} = orderListStyle();
    const {t} = React.useContext(LocalizationContext);
    const isMountedRef = useRef(null);
    const [loading, setLoading] = useState(false);
    const [orders, setOrders] = useState([]);
    const [shadowTab, setShadowTab] = useState('');
    const [activeTab, setActiveTab] = useState('clothes');
    const [activeSubTab, setActiveSubTab] = useState('picking');
    const [tabCounts, setTabCounts] = useState(null);

    const tabs = [
        {
            title: 'clothes.title',
            value: 'clothes',
        },
        {
            title: 'clothes.transfers',
            value: 'transfers',
        },
    ];

    const tabsTransfers = [
        {
            title: 'clothes.new',
            value: 'new',
        },
        {
            title: 'clothes.ordered',
            value: 'ordered',
        },
        {
            title: 'clothes.delivered',
            value: 'delivered',
        },
    ];

    const tabsClothes = [
        {
            title: 'clothes.picking',
            value: 'picking',
        },
        {
            title: 'clothes.inPrinting',
            value: 'inPrinting',
        },
        {
            title: 'clothes.transfersDone',
            value: 'transfersDone',
        },
        {
            title: 'clothes.notEnoughProducts',
            value: 'notEnoughProducts',
        },
        {
            title: 'clothes.restorders',
            value: 'restorders',
        },
    ];

    useEffect(() => {
        isMountedRef.current = true;

        if (isMountedRef.current) {
            if (activeTab === 'transfers') {
                let newCount = 0, orderedCount = 0, deliveredCount = 0;
                let _orders = transfersList.filter((item) => {

                    if (item.status === 11) newCount++;
                    if (item.status === 12) orderedCount++;
                    if (item.status === 13) deliveredCount++;

                    if (activeSubTab === 'new' && item.status === 11) return true;
                    if (activeSubTab === 'ordered' && item.status === 12) return true;
                    if (activeSubTab === 'delivered' && item.status === 13) return true;

                    return false;
                });

                setTabCounts({new: newCount, ordered: orderedCount, delivered: deliveredCount});
                setOrders(_orders);
            } else {
                let picking = 0, inPrinting = 0, transfersDone = 0, notEnoughProducts = 0, restorders = 0;
                let _orders = clothesList.filter((item) => {

                    if (item.status === 8 && item.restorder <= 0) picking++;
                    if (item.status === 10) inPrinting++;
                    if (item.status === 1) transfersDone++;
                    if (item.status === 9) notEnoughProducts++;
                    if (item.restorder > 0 && item.status === 8) restorders++;

                    if (activeSubTab === 'restorders' && item.restorder > 0 && item.status === 8) return true;
                    if (activeSubTab === 'picking' && item.status === 8 && item.restorder <= 0) return true;
                    if (activeSubTab === 'inPrinting' && item.status === 10) return true;
                    if (activeSubTab === 'transfersDone' && item.status === 1) return true;
                    if (activeSubTab === 'notEnoughProducts' && item.status === 9) return true;

                    return false;
                });

                setTabCounts({
                    picking: picking,
                    inPrinting: inPrinting,
                    transfersDone: transfersDone,
                    notEnoughProducts: notEnoughProducts,
                    restorders: restorders
                });
                setOrders(_orders);
            }
            _setLoadingVisible(false);
            setLoading(false);
        }

        return () => (isMountedRef.current = false);
    }, [transfersList, activeTab, activeSubTab]);

    const getPath = (item) => {
        return `${activeTab === 'clothes' ?
            (item.status === 8 ? 'ClothesItemScreen' : item.status === 1 ? 'TransfersDoneScreen' :
                item.status === 9 ?
                    'ClothesNotEnoughProductsScreen' : item.status === 10 ? 'ClothesInPrintingScreen' : 'ClothesInPrintingScreen') : 'TransfersItemScreen'}`
    }

    const onRefresh = useCallback(async () => {
        setLoading(true);
        try {
            if(activeTab === 'clothes') _getClothesList({ loading: false });
            else _getTransfersList({ loading: false });
        } catch (error) {
            console.error(error);
        }
    }, []);

    return (
        <View style={{...styles.contentWrapper}}>
            <Tabs
                tabs={tabs}
                activeTab={activeTab}
                shadowTab={shadowTab}
                onSelect={(value) => {
                    setActiveTab(value);
                    setActiveSubTab(value === 'clothes' ? 'picking' : 'new')
                }}
            />

            <TabsTransfers
                tabs={activeTab === 'clothes' ? tabsClothes : tabsTransfers}
                activeTab={activeSubTab}
                shadowTab={shadowTab}
                icons={iconsSubTab}
                currentCount={tabCounts}
                contentStyle={activeTab === 'transfers' ? {justifyContent: 'space-around', flex: 1} : {}}
                onSelect={(value) => {
                    setActiveSubTab(value);
                }}
            />

            <View style={{backgroundColor: '#F3F6FB', paddingTop: 8, flex: 1}}>
                <FlatList
                    data={orders}
                    ListEmptyComponent={
                        <View style={styles.noOrdersContainer}>
                            <Image source={require('../../../assets/images/clothes/no_orders.png')}
                                   style={{width: 50, height: 50, resizeMode: 'contain'}}/>
                            <Text style={{...styles.noResult, textAlign: 'center'}}>{t('common.no_orders')}</Text>
                        </View>
                    }
                    keyExtractor={(item) => item.id.toString()}
                    renderItem={({item}) => (
                        <ClothesListItem
                            item={item}
                            type={activeTab}
                            onPress={() => {
                                NavigationService.navigate(getPath(item), {
                                    order: item,
                                });
                            }}
                        />
                    )}
                    refreshControl={
                        <RefreshControl refreshing={loading} onRefresh={onRefresh} />
                    }
                />
            </View>
        </View>
    );
};

ListView.propTypes = {
    transfersList: PropTypes.array,
    _setLoadingVisible: PropTypes.func,
    deliveredOrders: PropTypes.array,
    _getOrdersDelivered: PropTypes.func,
    _getTransfersList: PropTypes.func,
    _getClothesList: PropTypes.func,
};

export default connect(mapStateToProps, mapDispatchToProps)(ListView);
