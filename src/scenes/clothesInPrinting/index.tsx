import React, {useEffect, useRef, useState} from 'react';
import {connect} from 'react-redux';
import PropTypes from 'prop-types';
import {
    Image,
    SafeAreaView,
    Text, TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import PreviewModal from "./modals/preview";
import 'moment/locale/sv';
import {EventProvider} from 'react-native-outside-press';

import LocalizationContext from '../../context/LocalizationContext';
import {orderStyle} from './style';

import {getTransfersInfo, moveClothOrderToReady, returnToPicking, getShelfsList} from '../../actions/clothes';

import KeyboardAvoidingComponent from '../../components/KeyboardAvoidingComponent';
import {setLoadingVisible} from "../../actions/common";
import ReceiversModal from "./modals/receivers";
import ShelfsModal from "./modals/shelfs";
import HeadActionsClothes from "../../components/clothes/headerActions";
import ClothesContainer from "../../components/clothes/ClothesContainer";
import HeaderClothes from "../../components/clothes/header";
import ClothesPrintintingItem from "../../components/clothes/clothesPrintintingItem";

const mapStateToProps = (state) => {
    return {
        curOrderInfo: state.clothes.curOrderInfo,
        shelfsList: state.clothes.shelfsList,
    };
};

const mapDispatchToProps = (dispatch) => {
    return {
        _getTransfersInfo: (value) => dispatch(getTransfersInfo(value)),
        _confirmTransfer: (value) => dispatch(moveClothOrderToReady(value)),
        _returnToPickingTab: (value) => dispatch(returnToPicking(value)),
        _getShelfsList: () => dispatch(getShelfsList()),
    };
};

const ClothesItemScreen = ({
                               navigation,
                               route,
                               _getTransfersInfo,
                               _confirmTransfer,
                               _returnToPickingTab,
                               _getShelfsList,
                               curOrderInfo,
                               shelfsList,
                           }) => {
    const {styles, textInputStyles} = orderStyle();
    const {t} = React.useContext(LocalizationContext);
    const isMountedRef = useRef(null);
    const [order, setOrder] = useState<any>({
        id: null,
        date: null,
        object: null,
        customer: null,
        note: null,
        items: null,
        positions: null,
    });
    const [itemsData, setItemsData] = useState([]);
    const [openItems, setOpenItems] = useState({});
    const [numberOfPackages, setNumberOfPackages] = useState('1');
    const [modalPreview, setModalPreview] = useState({open: false, modalName: '', modalCompany: '', images: []});
    const [modalReceivers, setModalReceivers] = useState({
        open: false,
        modalName: '',
        modalCompany: '',
        receivers: [],
        type: 'list'
    });
    const [isOpenShelfs, setIsOpenShelfs] = useState(false);
    const [photo, setPhoto] = useState([]);
    const [shelfs, setShelfs] = useState([]);
    const [selectShelfs, setSelectShelfs] = useState([]);

    useEffect(() => {
        isMountedRef.current = true;
        if (isMountedRef.current) {
            if (route.params && route.params.order) {
                getInfo(route.params.order);
                _getShelfsList();
            }
        }
        return () => {
            isMountedRef.current = false;
        };
    }, [route]);

    useEffect(() => {
        if (shelfsList?.shelf_list) {
            setShelfs(JSON.parse(shelfsList.shelf_list));
        }
    }, [shelfsList]);

    useEffect(() => {
        isMountedRef.current = true;
        if (isMountedRef.current) {
            let _curOrderInfo = {...curOrderInfo};

            if (_curOrderInfo) {
                setOrder(_curOrderInfo);
                if (_curOrderInfo.items?.clothes.length > 0) {
                    const tmpItems = _curOrderInfo.items?.clothes.map(item => {
                        const transfers = parseTransfers(item?.meta?.itemAssignedTransfers);
                        const hasTransfers = transfers.length > 0;

                        return {
                            ...item,
                            isChecked: !hasTransfers,
                        };
                    });
                    setItemsData([...tmpItems]);
                }
            }
        }
        return () => {
            isMountedRef.current = false;
        };
    }, [curOrderInfo]);

    const handleCheckboxChange = (id) => {
        const newItemsData = [...itemsData];
        newItemsData.map((item) => {
            if (item.id === id) item.isChecked = !item.isChecked;
        });
        setItemsData(newItemsData);
    };

    const uniqueItems = itemsData.reduce((unique, item) => {
        if (!unique.some(obj => obj.id === item.id)) {
            unique.push(item);
        }
        return unique;
    }, []);

    const isAllChecked = uniqueItems.every(item => item?.isChecked);


    const getInfo = (order) => {
        const formData = new FormData();
        formData.append('id', order.id);
        _getTransfersInfo(formData);
    };

    const onSavePhoto = (item) => {
        setPhoto([...photo, item]);
    };
    const onSavePhotoFromGallery = (items) => {
        setPhoto([...items]);
    };

    const confirmOrder = (shelfs) => {
        setLoadingVisible(true);
        const formattedItems = itemsData.map(item => ({
            type: 'transfer',
            reservation_id: item.reservation_id,
            amount: item.amount,
        }));

        const formData = new FormData();
        formData.append('id', order.id);
        formData.append('rest', '0');
        formData.append('number_of_packages', numberOfPackages);
        formData.append('shelves', JSON.stringify(shelfs));
        formData.append('data', JSON.stringify(formattedItems));

        if (photo && photo.length > 0) {
            photo.forEach((item) => {
                let _value = 'data:image/png;base64,' + item.toString();
                formData.append('photo[]', _value);
            });
        }

        _confirmTransfer(formData);
    };

    const onReturnToPicking = () => {
        const formData = new FormData();
        formData.append('id', order.id);
        _returnToPickingTab(formData);
    }

    const toggleItem = (id) => {
        setOpenItems(prevState => ({
            ...prevState,
            [id]: !prevState[id]
        }));
    };

    const parseTransfers = (stringObject) => {
        try {
            const parsedObject = JSON.parse(stringObject);
            if (Object.keys(parsedObject).length === 0) {
                return [];
            } else {
                return Object.values(parsedObject);
            }
        } catch (error) {
            return []
        }
    }

    const parseReceivers = (obj) => {
        return Object.entries(obj).map(([key, value]) => {
            if (key !== "company") {
                return {
                    id: value?.person.id,
                    name: value?.person.name,
                    clothes: value?.clothes
                };
            } else {
                return {
                    id: -1,
                    name: value?.person.name,
                    clothes: value?.clothes
                };
            }
        }).filter(item => item !== undefined);
    };

    const handleNumberOfPackagesChange = (value) => {
        const intValue = parseInt(value, 10);

        if (!isNaN(intValue) && intValue >= 1) {
            setNumberOfPackages(String(intValue));
        } else if (value === '') {
            setNumberOfPackages('');
        }
    };

    return (
        <EventProvider>
            <PreviewModal
                t={t}
                open={modalPreview.open}
                modalName={modalPreview.modalName}
                modalCompany={modalPreview.modalCompany}
                images={modalPreview.images}
                setOpen={() => {
                    setModalPreview({
                        open: false,
                        modalName: '',
                        modalCompany: '',
                        images: []
                    })
                }}
            />
            <ReceiversModal
                t={t}
                open={modalReceivers.open}
                modalName={modalReceivers.modalName}
                receivers={modalReceivers.receivers}
                type={modalReceivers.type}
                setOpen={() => {
                    setModalReceivers({
                        open: false,
                        modalCompany: order.customer.name,
                        modalName: '',
                        receivers: [],
                        type: 'list'
                    })
                }}/>
            <ShelfsModal
                t={t}
                open={isOpenShelfs}
                countPackages={numberOfPackages}
                shelfs={shelfs}
                setOpen={(items) => {
                    setIsOpenShelfs(false);
                    if (items) {
                        setSelectShelfs([...items]);
                        confirmOrder([...items]);
                    }
                }}
            />
            <KeyboardAvoidingComponent>
                <SafeAreaView style={styles.container}>
                    <HeadActionsClothes
                        order={order}
                        isGallery={true}
                        navigation={navigation}
                        onOpenGallery={() => {
                            navigation.navigate('ViewsPhotosScreen', {
                                onSavePhotoFromGallery, order, photo
                            });
                        }}
                    />

                    {order && order.id !== null && order.object && (
                        <View style={{flex: 1}}>
                            <ClothesContainer>
                                <HeaderClothes
                                    navigation={navigation}
                                    order={order}
                                    countProducts={uniqueItems.length}
                                />

                                <View
                                    style={{
                                        ...styles.content,
                                        paddingTop: 12,
                                        flex: 1,
                                        justifyContent: 'space-between'
                                    }}>
                                    <View>
                                        <Text style={styles.title}>{t('clothes.cloth')}</Text>
                                        {itemsData.length > 0 && uniqueItems.map((item) => (
                                            parseTransfers(item?.meta?.itemAssignedTransfers).length > 0 && (
                                                <ClothesPrintintingItem
                                                    key={item.reservation_id}
                                                    item={item}
                                                    order={order}
                                                    handleCheckboxChange={handleCheckboxChange}
                                                    setModalReceivers={setModalReceivers}
                                                    setModalPreview={setModalPreview}
                                                    toggleItem={toggleItem}
                                                    openItems={openItems}
                                                />
                                            )
                                        ))}
                                        {itemsData.length > 0 && uniqueItems.map((item) => (
                                            parseTransfers(item?.meta?.itemAssignedTransfers).length <= 0 && (
                                                <View key={item.reservation_id} style={styles.item}>
                                                    <View
                                                        style={{
                                                            flexDirection: 'row',
                                                            justifyContent: 'space-between',
                                                            alignItems: 'center'
                                                        }}>
                                                        <View style={{flexDirection: 'row', maxWidth: '80%'}}>
                                                            <Image
                                                                source={require('../../assets/images/clothes/t-shirt.png')}
                                                                style={{
                                                                    width: 24,
                                                                    height: 24,
                                                                    resizeMode: 'contain',
                                                                    marginRight: 6
                                                                }}
                                                            />
                                                            <Text style={styles.title}>{item.name}</Text>
                                                        </View>
                                                    </View>
                                                    <Text
                                                        style={{...styles.noteText, marginTop: 12, marginBottom: 8}}
                                                    >
                                                        {`${t('clothes.quantity')}: ${order?.clothAggregated[item.id].cloth?.amount || '0'}`}
                                                    </Text>
                                                </View>
                                            )))}

                                        <TouchableOpacity onPress={() => {
                                            setModalReceivers({
                                                open: true,
                                                modalCompany: order.customer.name,
                                                modalName: order?.fake_id || order.id,
                                                receivers: parseReceivers(order.remountedReceivers),
                                                type: 'all'
                                            })
                                        }}
                                        >
                                            <View style={{
                                                ...styles.item,
                                                justifyContent: 'space-between',
                                                flexDirection: 'row',
                                                alignItems: 'center'
                                            }}>
                                                <View
                                                    style={{...styles.buttonPreview}}>
                                                    <Image
                                                        source={require('../../assets/images/clothes/people.png')}
                                                        style={{
                                                            width: 18,
                                                            height: 18,
                                                            resizeMode: 'contain',
                                                            marginRight: 10
                                                        }}/>
                                                    <Text
                                                        style={{
                                                            ...styles.buttonPreviewText,
                                                            textDecorationLine: 'none'
                                                        }}>{`${t('clothes.receivers')}: `}</Text>
                                                </View>
                                                <Image
                                                    source={require('../../assets/images/clothes/arrowRight.png')}
                                                    style={{
                                                        width: 18,
                                                        height: 18,
                                                        resizeMode: 'contain',
                                                        marginRight: 10
                                                    }}
                                                />
                                            </View>
                                        </TouchableOpacity>

                                    </View>
                                    <View style={{
                                        paddingVertical: 16,
                                        paddingTop: 8,
                                        backgroundColor: 'white',
                                        marginHorizontal: -20,
                                        paddingHorizontal: 20
                                    }}>
                                        <View>
                                            <Text
                                                style={{
                                                    ...styles.noteText,
                                                    fontWeight: '600',
                                                    marginBottom: 8
                                                }}>{t('clothes.numberPackages')}</Text>
                                            <TextInput
                                                placeholder={t('clothes.numberPackages')}
                                                placeholderTextColor='#B5C2D2'
                                                style={{...textInputStyles.input, width: '100%'}}
                                                keyboardType='numeric'
                                                value={numberOfPackages}
                                                onChangeText={handleNumberOfPackagesChange}
                                            />
                                            <TouchableOpacity
                                                disabled={!isAllChecked || !numberOfPackages}
                                                style={[
                                                    isAllChecked ? styles.button : styles.buttonDisabled,
                                                    {marginTop: 10},
                                                ]}
                                                onPress={() => {
                                                    setIsOpenShelfs(true)
                                                }}
                                            >
                                                <Text style={[
                                                    isAllChecked ? styles.buttonTitle : styles.buttonDisabledTitle
                                                ]}>
                                                    {t('clothes.readyForStock')}
                                                </Text>
                                            </TouchableOpacity>

                                            <View
                                                style={{
                                                    flexDirection: 'row',
                                                    width: '100%',
                                                    justifyContent: 'space-between'
                                                }}>
                                                <TouchableOpacity
                                                    style={[
                                                        styles.buttonSecondary,
                                                        {marginTop: 16, width: '75%'},
                                                    ]}
                                                    onPress={onReturnToPicking}
                                                >
                                                    <View
                                                        style={{
                                                            flexDirection: 'row',
                                                            alignItems: 'center',
                                                            justifyContent: 'center'
                                                        }}>
                                                        <Text style={[styles.buttonTitle]}>
                                                            {t('clothes.returnToInPicking')}
                                                        </Text>
                                                    </View>
                                                </TouchableOpacity>
                                                <TouchableOpacity
                                                    style={[
                                                        {marginTop: 16},
                                                    ]}
                                                    onPress={() => {
                                                        navigation.navigate('PhotoDeliveryScreen', {
                                                            onSavePhoto
                                                        });
                                                    }}
                                                >
                                                    <View style={styles.itemPositionsNewWrapper}>
                                                        <Image
                                                            source={require('../../assets/images/clothes/photo.png')}
                                                            style={{
                                                                width: 24,
                                                                height: 24,
                                                                resizeMode: 'contain',
                                                            }}/>
                                                    </View>
                                                </TouchableOpacity>
                                            </View>
                                        </View>
                                    </View>
                                </View>
                            </ClothesContainer>
                        </View>
                    )}
                </SafeAreaView>
            </KeyboardAvoidingComponent>
        </EventProvider>
    );
};

ClothesItemScreen.propTypes = {
    navigation: PropTypes.object.isRequired,
    route: PropTypes.object.isRequired,
    _getTransfersInfo: PropTypes.func,
    _confirmTransfer: PropTypes.func,
    _returnToPickingTab: PropTypes.func,
    _getShelfsList: PropTypes.func,
    curOrderInfo: PropTypes.object,
    shelfsList: PropTypes.array,
};

export default connect(mapStateToProps, mapDispatchToProps)(ClothesItemScreen);
