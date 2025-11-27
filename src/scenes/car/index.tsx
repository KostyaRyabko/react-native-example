import React, { useEffect, useRef, useState } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import {View, Text, TouchableOpacity, FlatList, SafeAreaView, Modal} from 'react-native';
import {FontAwesome, Ionicons} from '@expo/vector-icons';

import { setLoadingVisible } from '../../actions/common';
import {getCarList, getCar, parkCar, getGaragesList} from "../../actions/car";

import * as NavigationService from './../../services/NavigationService';
import LocalizationContext from './../../context/LocalizationContext';
import { useStyle } from './style';
import {Colors, useCommonStyle} from './../../styles';
import Tabs from "../../components/Tabs.component";
import {modalStyle} from "../driverPick/style";
import Button from "../../components/Button";
import {orderStyle} from "../orderItem/style";
import SelectField from "../../components/SelectField";

const mapStateToProps = (state) => {
    return {
        loadingVisible: state.common.loadingVisible,
        carList: state.car.carList,
        user: state.auth.user,
        garagesList: state.car.garagesList,
    };
};

const mapDispatchToProps = (dispatch) => {
    return {
        _getCarList: () => dispatch(getCarList()),
        _setLoadingVisible: (value) => dispatch(setLoadingVisible(value)),
        _parkCar: (value) => dispatch(parkCar(value)),
        _getCar: (value) => dispatch(getCar(value)),
        _getGaragesList: () => dispatch(getGaragesList()),
    };
};

const CarList = ({
     navigation,
     _getCarList,
     carList,
     user,
     loadingVisible,
     _getCar,
     _parkCar,
     _getGaragesList,
     garagesList,
}) => {
    const {common} = useCommonStyle();
    const {modalStyles} = modalStyle();
    const { t } = React.useContext(LocalizationContext);
    const isMountedRef = useRef(null);
    const [curCar, setCurCar] = useState(null);
    const [typeCar, setTypeCar] = useState("");
    const [activeTab, setActiveTab] = useState('all');
    const [availableCar, setAvailableCar] = useState([]);
    const [open, setOpen] = useState(false);
    const [openGetCar, setOpenGetCar] = useState(false);
    const [garage, setGarage] = useState(null);
    const { styles } = useStyle();
    const { selectStyles } = orderStyle();

    const carTabs = [
        {
            title: 'car.all',
            value: 'all',
        },
        {
            title: 'car.available',
            value: 'available',
        },
    ];

    useEffect(() => {
        isMountedRef.current = true;
        const unsubscribe = navigation.addListener('focus', () => {
            isMountedRef.current = true;
            if (isMountedRef.current) {
                _getCarList();
                _getGaragesList();
            }
        });
        return () => {
            isMountedRef.current = false;
            unsubscribe();
        };
    }, [navigation]);
    useEffect(() => {
        if (carList?.length > 0) {
            const available = carList.filter((res) => res.status !== "busy");
            setAvailableCar(available);
            const selectCar = carList.find((res) => res.user_by_user.id === user.id && res.status === "busy");
            if (selectCar) {
                setGarage(selectCar?.garage?.id);
                setCurCar(selectCar);
                setTypeCar("selected");
            } else {
                const primaryCar = carList.find((res) => res.is_primary);
                if (primaryCar) {
                    setGarage(primaryCar?.garage?.id);
                    setCurCar(primaryCar);
                    setTypeCar("primary");
                }
            }
        }
    }, [carList]);

    const parseSelectData = (data) => {
        const parseData = [];
        data.forEach((item) => parseData.push({label: item.name, value: item.id}));
        return parseData;
    };

    const actionWithCar = () => {
        if (typeCar === "selected") {
            setOpen(true);
        }
        else {
            if (curCar.user_by_user?.id && curCar.user_by_user.id != user.id) setOpenGetCar(true);
            else getCar();
        }
    };
    const parkCurrentCar = () => {
        const formData = new FormData();
        formData.append("car_id", curCar.id);
        formData.append("garage_id", garage);
        if (garage) {
            _parkCar(formData);
            setOpen(false);
        }
        else alert(t("car.errorSelectGarage"));
    };

    const getCar = () => {
        const formData = new FormData();
        formData.append("car_id", curCar.id);
        _getCar(formData);
    }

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
                                marginBottom: 15,
                            }}
                        >
                            {t("car.chooseTheGarage")}
                        </Text>
                        <SelectField
                            style={selectStyles}
                            value={garage}
                            onChange={(value) => setGarage(value)}
                            items={parseSelectData(garagesList)}
                            placeholder={{
                                label:
                                    garagesList.length === 0
                                        ? t('car.garagesIsEmpty')
                                        : t('car.selectGarage'),
                                color: Colors.placeholderText,
                            }}
                            icon={
                                <View style={styles.listIcon}>
                                    <FontAwesome
                                        name='list'
                                        size={22}
                                        color={Colors.darkGray}
                                    />
                                </View>
                            }
                        />
                        <View style={modalStyles.buttonsWrapper}>
                            <Button
                                small
                                style={{ ...modalStyles.button, width: 100 }}
                                text={t('common.save')}
                                onPress={parkCurrentCar}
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
            <Modal visible={openGetCar} transparent>
                <View style={modalStyles.modalWrapper}>
                    <View style={modalStyles.modalContent}>
                        <Text
                            style={{
                                ...modalStyles.headerTitle,
                                textAlign: 'center',
                                fontSize: 16,
                                marginBottom: 15,
                            }}
                        >
                            {t("car.modalText")}
                        </Text>
                        <View style={modalStyles.buttonsWrapper}>
                            <Button
                                small
                                style={{...modalStyles.button, width: 100}}
                                text={t('common.yes')}
                                onPress={() => {
                                    getCar();
                                    setOpenGetCar(false);
                                }}
                            />
                            <Button
                                small
                                style={{...modalStyles.button, width: 100}}
                                text={t('common.no')}
                                onPress={() => setOpenGetCar(false)}
                            />
                        </View>
                    </View>
                </View>
            </Modal>
            <SafeAreaView style={styles.container}>
                <View style={{ ...common.header, flexDirection: "column" }}>
                    <Text style={styles.headerTitle}>
                        {
                            typeCar === "selected" ?
                                t('car.selectCar') :
                                typeCar === "primary" ?
                                    t('car.primaryCar') :
                                    t('car.title')
                        }
                    </Text>

                    {curCar && (
                        <View style={[styles.itemRow, styles.selectCar]}>
                            <View style={styles.itemIcon}>
                                <Ionicons name='car' size={24} color={Colors.darkGray} />
                            </View>
                            <View style={styles.itemIdWrapper}>
                                <Text style={styles.itemId}>#{curCar.id}</Text>
                            </View>
                            <View style={styles.itemListData}>
                                <Text style={styles.itemListName}>
                                    {`${curCar.name} - ${curCar.car_number}`}
                                </Text>
                                <Text style={styles.itemListName}>{curCar.garage.name}</Text>
                                <Text style={styles.itemListName}>{curCar.user_by_user?.id ? curCar.user_by_user.name : 'Ledig'}</Text>
                                {
                                    curCar.user_by_user?.id && curCar.user_by_user.id != user.id && (
                                        <Text style={styles.itemListNameRed}>Används av en annan, vill du ta över bilen?</Text>
                                    )
                                }

                            </View>
                            <Button
                                textSmall
                                style={styles.controlButton}
                                disabled={loadingVisible}
                                text={ typeCar === "selected" ? t('car.parkCar') : t('car.getCar')}
                                onPress={actionWithCar}
                            />
                        </View>
                    )}
                </View>
                <Tabs
                    tabs={carTabs}
                    activeTab={activeTab}
                    onSelect={setActiveTab}
                />
                <FlatList
                    bounces={false}
                    data={activeTab === "all" ? carList : availableCar}
                    ListEmptyComponent={
                        <View style={styles.mh20}>
                            <Text style={styles.noResult}>{t('common.no_cars')}</Text>
                        </View>
                    }
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => {
                        return (
                            <TouchableOpacity
                                key={item.id}
                                onPress={() =>
                                    NavigationService.navigate('CarSelectScreen', {
                                        car: item,
                                        carList,
                                    })
                                }
                            >
                                <View style={styles.itemRow}>
                                    <View style={styles.itemIcon}>
                                        <Ionicons name='car' size={24} color={Colors.darkGray} />
                                    </View>
                                    <View style={styles.itemIdWrapper}>
                                        <Text style={styles.itemId}>#{item.id}</Text>
                                    </View>
                                    <View style={styles.itemListCar}>
                                        <Text style={styles.itemListName}>
                                            {`${item.name} - ${item.car_number}`}
                                        </Text>
                                        <Text
                                            style={styles.itemListName}
                                        >{item.garage.name}</Text>
                                        <Text style={styles.itemListName}>{item.user_by_user?.id ? item.user_by_user.name : 'Ledig'}</Text>
                                    </View>
                                </View>
                            </TouchableOpacity>
                        );
                    }}
                />
            </SafeAreaView>
        </>
    );
};

CarList.propTypes = {
    navigation: PropTypes.object.isRequired,
    _getCarList: PropTypes.func,
    carList: PropTypes.array,
    garagesList: PropTypes.array,
    user: PropTypes.object,
    _setLoadingVisible: PropTypes.func,
    _getCar: PropTypes.func,
    _parkCar: PropTypes.func,
    _getGaragesList: PropTypes.func,
    type: PropTypes.string,
    loadingVisible: PropTypes.bool,
};

export default connect(mapStateToProps, mapDispatchToProps)(CarList);
