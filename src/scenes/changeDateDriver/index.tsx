import React, { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import { connect } from 'react-redux';
import { Text, TouchableOpacity, View, SafeAreaView, Modal } from 'react-native';
import moment from 'moment';
import { Calendar, LocaleConfig } from 'react-native-calendars';
import { setLoadingVisible } from '../../actions/common';
import LocalizationContext from '../../context/LocalizationContext';
import {orderListStyle} from '../orderList/style';
import {useStyle} from '../driverDeliver/style';
import { Colors } from '../../styles';
import { setChangeDeliveryDate } from '../../actions/driver';
import { Entypo } from "@expo/vector-icons";
import {driverStyle} from "../driver/style";
import { getStatusColor } from "../../utils";
import Button from "../../components/Button";
import {modalStyle} from "../driverPick/style";
import * as NavigationService from "../../services/NavigationService";
import { ScrollView } from 'react-native-gesture-handler';

LocaleConfig.locales['en'] = {
    monthNames: [
        'January',
        'February',
        'March',
        'April',
        'May',
        'June',
        'July',
        'August',
        'September',
        'October',
        'November',
        'December',
    ],
    monthNamesShort: [
        'Jan.',
        'Feb.',
        'Mar.',
        'Apr.',
        'May.',
        'Jun.',
        'Jul.',
        'Aug.',
        'Sep.',
        'Oct.',
        'Nov.',
        'Dec.',
    ],
    dayNames: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
    ],
    dayNamesShort: ['Sun.', 'Mon.', 'Tue.', 'Wed.', 'Thu.', 'Fri.', 'Sat.'],
};

LocaleConfig.locales['sv'] = {
    monthNames: [
        'Januari',
        'Februari',
        'Mars',
        'April',
        'Maj',
        'Juni',
        'Juli',
        'Augusti',
        'September',
        'Oktober',
        'November',
        'December',
    ],
    monthNamesShort: [
        'Jan.',
        'Febr.',
        'Mars.',
        'April.',
        'Maj.',
        'Juni.',
        'Juli.',
        'Aug.',
        'Sept.',
        'Okt.',
        'Nov.',
        'Dec.',
    ],
    dayNames: [
        'Söndag',
        'Måndag',
        'Tisdag',
        'Onsdag',
        'Torsdag',
        'Fredag',
        'Lördag',
    ],
    dayNamesShort: ['Sön.', 'Mån.', 'Tis.', 'Ons.', 'Tors.', 'Fre.', 'Lör.'],
};

const mapDispatchToProps = (dispatch) => {
    return {
        _setLoadingVisible: (value) => dispatch(setLoadingVisible(value)),
        _setChangeDeliveryDate: (value) => dispatch(setChangeDeliveryDate(value)),
    };
};

const mapStateToProps = (state) => {
    return {};
};

const ChangeDateDriver = ({
  _setLoadingVisible,
  route,
  _setChangeDeliveryDate,
  navigation
}) => {
    const { t, locale } = React.useContext(LocalizationContext);

    const { styleOrder } = useStyle();
    const { styles } = orderListStyle();
    const { commonStyles, selectStyles } = driverStyle();
    const {modalStyles} = modalStyle();
    const isMountedRef = useRef(null);
    const [customDatesStyles, setCustomDatesStyles] = useState({});
    const [activeDay, setActiveDay] = useState(null);
    const [open, setOpen] = useState(false);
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
        customer_note: null,
        status: null,
        type: null,
        positions: null,
        city: null,
        zip: null,
        address: null,
        contact_name: null,
        contact_email: null,
        contact_phone: null,
    });

    LocaleConfig.defaultLocale = locale;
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

    const changeCalendarStyle = (_activeDay) => {
        let _customDatesStyles = {};

        let today = new Date();
        let todayDate = moment(today).format('YYYY-MM-DD');
        if (!_customDatesStyles[todayDate]) {
            _customDatesStyles[todayDate] = {
                selected: true,
                marked: false,
                selectedColor: Colors.lineBg,
                selectedTextColor: Colors.black,
            };
        }

        let _activeDate = moment(_activeDay).format('YYYY-MM-DD');
        _customDatesStyles[_activeDate] = {
            selected: true,
            marked: false,
            selectedColor: Colors.primary,
            selectedTextColor: Colors.white,
        };

        setCustomDatesStyles(_customDatesStyles);
    };

    const changeDateOrder = () => {
        const formData = new FormData();
        formData.append('id', order.id);
        formData.append('date', activeDay);
        _setChangeDeliveryDate(formData);
        if (order.status !== 3) {
            NavigationService.navigate('DriverDeliverScreen', {
                order,
            });
        } else {
            NavigationService.navigate('DriverScreen');
        }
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
                            }}
                        >
                            {t('driver_pick.modal_confirm_change_date_driver')}?
                        </Text>
                        <View style={modalStyles.buttonsWrapper}>
                            <Button
                                small
                                style={{ ...modalStyles.button, width: 100 }}
                                text={t('driver_pick.confirm')}
                                onPress={changeDateOrder}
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
            <SafeAreaView style={styles.container}>
                <ScrollView>
                      <View style={styles.contentWrapper}>
                    {order && (
                        <View style={styleOrder.headerNav}>
                            <TouchableOpacity
                                style={styleOrder.headerBtn}
                                onPress={() => navigation.goBack()}
                            >
                                <Entypo
                                    name='chevron-thin-left'
                                    size={34}
                                    color={Colors.primary}
                                />
                            </TouchableOpacity>
                            <Text style={styleOrder.headerId}>
                                {t('orders.title')} #{order.fake_id || order.id}
                            </Text>
                            <View
                                style={{
                                    ...commonStyles.itemPositionsWrapper,
                                    backgroundColor: getStatusColor(order.status),
                                }}
                            >
                                <Text style={commonStyles.itemPositions}>{order.positions}</Text>
                            </View>
                        </View>
                    )}
                    <View style={styles.calendarWrapper}>
                        <Calendar
                            key={locale}
                            minDate={new Date()}
                            firstDay={1}
                            markedDates={customDatesStyles}
                            onDayPress={(day) => {
                                setActiveDay(day.dateString);
                                changeCalendarStyle(day.dateString);
                            }}
                        />
                    </View>
                    <View style={{ alignItems: 'center' }}>
                        <Button
                            small
                            style={styleOrder.button}
                            disabled={!activeDay || !order || order.id === null}
                            text={t('driver.change_return_date')}
                            onPress={() => setOpen(true)}
                        />
                    </View>
                </View>
                </ScrollView>
              
            </SafeAreaView>
        </>
    );
};

ChangeDateDriver.propTypes = {
    navigation: PropTypes.object.isRequired,
    route: PropTypes.object.isRequired,
    _setLoadingVisible: PropTypes.func,
    _setChangeDeliveryDate: PropTypes.func,
};

export default connect(mapStateToProps, mapDispatchToProps)(ChangeDateDriver);
