import React, {useEffect, useMemo, useRef, useState} from 'react';
import {connect} from 'react-redux';
import PropTypes from 'prop-types';
import {
    View,
    Text,
    TouchableOpacity,
    SafeAreaView,
    Modal,
    Platform
} from 'react-native';
import {Entypo, FontAwesome} from '@expo/vector-icons';
import {ScrollView} from 'react-native-gesture-handler';

import LocalizationContext from '../../context/LocalizationContext';
import {modalStyle} from '../driverPick/style';
import {useStyle} from './style';
import {driverStyle} from '../driver/style';
import {Colors} from '../../styles';

import {setLoadingVisible} from '../../actions/common';
import {getCar, getCarDriverList, changeDriver, primaryCar, parkCar} from '../../actions/car';

import Button from '../../components/Button';
import {orderStyle} from "../orderItem/style";
import SelectField from "../../components/SelectField";

const mapStateToProps = (state) => {
    return {
        loadingVisible: state.common.loadingVisible,
        curOrderInfo: state.order.curOrderInfo,
        driverList: state.car.driverList,
        garagesList: state.car.garagesList,
        carList: state.car.carList,
        user: state.auth.user,
    };
};

const mapDispatchToProps = (dispatch) => {
    return {
        _setLoadingVisible: (value) => dispatch(setLoadingVisible(value)),
        _getCarDriverList: () => dispatch(getCarDriverList()),
        _setPrimaryCar: (value) => dispatch(primaryCar(value)),
        _getCar: (value) => dispatch(getCar(value)),
        _parkCar: (value) => dispatch(parkCar(value)),
        _changeDriver: (value) => dispatch(changeDriver(value)),
    };
};

const SelectedCarScreen = ({
                               navigation,
                               route,
                               loadingVisible,
                               _getCarDriverList,
                               _setPrimaryCar,
                               _getCar,
                               _parkCar,
                               _changeDriver,
                               driverList,
                               garagesList,
                               carList,
                               user,
                           }) => {
    const { styles } = useStyle();
    const { commonStyles } = driverStyle();
    const { selectStyles } = orderStyle();
    const { modalStyles } = modalStyle();
    const {t} = React.useContext(LocalizationContext);
    const isMountedRef = useRef(null);
    const [open, setOpen] = useState(false);
    const [openGetCar, setOpenGetCar] = useState(false);
    const [car, setCar] = useState(null);
    const [garage, setGarage] = useState(null);
    const [selectDriver, setSelectDriver] = useState(null);

    useEffect(() => {
        isMountedRef.current = true;
        if (isMountedRef.current) {
            if (route.params && route.params.car) {
                setCar(route.params.car);
                setGarage(route.params.car?.garage?.id);
                _getCarDriverList();
                setSelectDriver(route.params.car?.user_by_user?.id);
            }
        }
        return () => {
            isMountedRef.current = false;
        };
    }, [route]);
    useMemo(() => {
        isMountedRef.current = true;
        if (isMountedRef.current) {
            if (carList.length > 0) {
                const findCar = carList.find((res) => res.id === car?.id);
                if (findCar) {
                    setCar(findCar);
                    setGarage(findCar?.garage?.id);
                    setSelectDriver(findCar?.user_by_user?.id);
                }
            }
        }
        return () => {
            isMountedRef.current = false;
        };
    }, [carList])

    const parseSelectData = (data) => {
        const parseData = [];
        data.forEach((item) => parseData.push({label: item.name, value: item.id}));
        return parseData;
    };
    const setPrimaryCar = () => {
        const formData = new FormData();
        formData.append("car_id", car.id);
        _setPrimaryCar(formData);
    };
    const getCurrentCar = () => {
        const formData = new FormData();
        formData.append("car_id", car.id);
        _getCar(formData);
        setOpenGetCar(false);
    };
    const parkCurrentCar = () => {
        const formData = new FormData();
        formData.append("car_id", car.id);
        formData.append("garage_id", garage);
        if (garage) {
            _parkCar(formData);
            setOpen(false);
        } else alert(t("car.errorSelectGarage"));
    };
    const changeDriverWithPlatform = (data) => {
        if (Platform.OS === "android" && selectDriver !== data && data !== undefined) carChangeDriver(data);
        setSelectDriver(data);
    };
    const carChangeDriver = (driverId) => {
        const formData = new FormData();
        formData.append("carId", car.id);
        const tmpData = Platform.OS === "ios" ? selectDriver : driverId;
        formData.append("driverId", tmpData);
        if (selectDriver || driverId) _changeDriver(formData);
    };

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
                                style={{...modalStyles.button, width: 100}}
                                text={t('common.save')}
                                onPress={parkCurrentCar}
                            />

                            <Button
                                small
                                style={{...modalStyles.button, width: 100}}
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
                                onPress={getCurrentCar}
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
                {car && (
                    <View style={styles.headerNav}>
                        <TouchableOpacity
                            style={styles.headerBtn}
                            onPress={() => navigation.navigate('CarScreen')}
                        >
                            <Entypo
                                name='chevron-thin-left'
                                size={34}
                                color={Colors.primary}
                            />
                        </TouchableOpacity>
                        <Text style={styles.headerId}>
                            {t('car.title')} #{car.id}
                        </Text>
                        <View
                            style={{
                                ...commonStyles.itemPositionsWrapper,
                                backgroundColor: "transparent",
                            }}
                        >
                            <Text style={commonStyles.itemPositions}>{car.positions}</Text>
                        </View>
                    </View>
                )}

                <ScrollView bounces={false}>
                    <View style={styles.containerInner}>
                        {car && (
                            <View>
                                <View style={styles.headerBar}>
                                    <View style={{...styles.infoRow, ...styles.withBorder}}>
                                        <View style={styles.headerRow}>
                                            <Text style={styles.objectTitle}>
                                                {t("car.carNumber")}
                                            </Text>
                                            <Text>{car?.car_number}</Text>
                                        </View>
                                    </View>
                                    <View style={{...styles.infoRow, ...styles.withBorder}}>
                                        <View style={styles.headerRow}>
                                            <Text style={styles.objectTitle}>
                                                {t("car.driver")}
                                            </Text>
                                            {user?.is_superadmin ? (
                                                <SelectField
                                                    style={selectStyles}
                                                    value={selectDriver}
                                                    onChange={(value) => changeDriverWithPlatform(value)}
                                                    onDone={carChangeDriver}
                                                    items={parseSelectData(driverList)}
                                                    placeholder={{
                                                        label:
                                                            driverList.length === 0
                                                                ? t('car.driversIsEmpty')
                                                                : t('car.selectDriver'),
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
                                            ) : <Text>{car?.user_by_user?.name}</Text>}
                                        </View>
                                    </View>
                                    <View style={{...styles.infoRow, ...styles.withBorder}}>
                                        <View style={styles.headerRow}>
                                            <Text style={styles.objectTitle}>
                                                {t("car.location")}
                                            </Text>
                                            <Text>{car?.garage?.name}</Text>
                                        </View>
                                    </View>
                                </View>
                            </View>
                        )}
                        {!car?.is_primary && (
                            <Button
                                small
                                style={styles.button}
                                disabled={loadingVisible || !car || car.id === null}
                                text={t('car.setPrimaryCar')}
                                onPress={setPrimaryCar}
                            />
                        )}
                        {car?.status !== "busy" && (
                            <Button
                                small
                                style={{...styles.button, marginTop: 0}}
                                disabled={loadingVisible || !car || car.id === null}
                                text={t('car.getCar')}
                                onPress={getCurrentCar}
                            />
                        )}
                        {(car?.status === "busy" && (user?.id === car?.user_by_user?.id || user.is_superadmin)) && (
                            <Button
                                small
                                style={{...styles.button, marginTop: 0}}
                                disabled={loadingVisible || !car || car.id === null}
                                text={t('car.parkCar')}
                                onPress={() => setOpen(true)}
                            />
                        )}

                        {(car?.status === "busy" && (user?.id !== car?.user_by_user?.id && !user.is_superadmin)) && (
                            <View>
                                <Button
                                    small
                                    style={{...styles.buttonRed, marginTop: 0}}
                                    disabled={loadingVisible || !car || car.id === null}
                                    text={t('car.getCar')}
                                    onPress={() => setOpenGetCar(true)}
                                />
                            </View>
                        )}

                        {user?.is_superadmin && (
                            <Button
                                small
                                style={{...styles.button, marginTop: 0}}
                                disabled={loadingVisible || !car || car.id === null}
                                text={t('common.showHistory')}
                                onPress={() => navigation.navigate('CarHistoryScreen', {
                                    car: car.id,
                                })}
                            />
                        )}
                    </View>
                </ScrollView>
            </SafeAreaView>
        </>
    );
};

SelectedCarScreen.propTypes = {
    navigation: PropTypes.object.isRequired,
    route: PropTypes.object.isRequired,
    _setLoadingVisible: PropTypes.func,
    _getCarDriverList: PropTypes.func,
    _getGaragesList: PropTypes.func,
    _setPrimaryCar: PropTypes.func,
    _getCar: PropTypes.func,
    _parkCar: PropTypes.func,
    _changeDriver: PropTypes.func,
    loadingVisible: PropTypes.bool,
    driverList: PropTypes.array,
    garagesList: PropTypes.array,
    carList: PropTypes.array,
    user: PropTypes.object,
};

export default connect(
    mapStateToProps,
    mapDispatchToProps,
)(SelectedCarScreen);
