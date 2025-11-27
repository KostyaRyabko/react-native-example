import React, { useState, useEffect, useRef } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import {
    View,
    Text,
    TouchableOpacity,
    ScrollView,
    SafeAreaView,
    useWindowDimensions, Dimensions, Platform,
} from 'react-native';
import moment from 'moment';
import 'moment/locale/sv';
import { Entypo } from '@expo/vector-icons';

import LocalizationContext from '../../context/LocalizationContext';
import withValidation from '../../hoc/withValidation';
import { useStyle } from "./style";
import { Colors, useCommonStyle } from '../../styles';

import { setLoadingVisible } from '../../actions/common';
import {getOrderInfo, getShippingList} from '../../actions/order';
import {
    sellerSaveOrder,
    getSellerCustomers,
    setSellerCustomers,
    saveOrder
} from '../../actions/seller';

import KeyboardAvoidingComponent from '../../components/KeyboardAvoidingComponent';
import TextField from '../../components/TextField';
import Autocomplete from '../../components/Autocomplete';
import Button from '../../components/Button';
import DatePicker from '../../components/DatePicker';
import SelectField from "../../components/SelectField";

const mapStateToProps = (state) => {
    return {
        curOrderInfo: state.order.curOrderInfo,
        shippingList: state.order.shippingList,
        loadingVisible: state.common.loadingVisible,
        customers: state.seller.customers,
    };
};

const mapDispatchToProps = (dispatch) => {
    return {
        _getOrderInfo: (value) => dispatch(getOrderInfo(value)),
        _getShippingList: () => dispatch(getShippingList()),
        _setLoadingVisible: (value) => dispatch(setLoadingVisible(value)),
        _saveOrder: (value) => dispatch(saveOrder(value)),
        _getSellerCustomers: (value) => dispatch(getSellerCustomers(value)),
        _setSellerCustomers: (value) => dispatch(setSellerCustomers(value)),
    };
};

const EditOrder = ({
 navigation,
 route,
 _getOrderInfo,
 _getShippingList,
 curOrderInfo,
 _setLoadingVisible,
 loadingVisible,
 shippingList,
 _getSellerCustomers,
 _setSellerCustomers,
 customers,
 errors,
 validateField,
 validateForm,
 _saveOrder
 }) => {
    const initialState = {
        order: {
            id: null,
        },
        customer: null,
    };

    const { t } = React.useContext(LocalizationContext);
    const { width, height } = useWindowDimensions();
    const {common} = useCommonStyle();

    const isMountedRef = useRef(null);
    const {styles, textInputStyles, textareaInputStyles } = useStyle();
    const [order, setOrder] = useState({
        id: null,
        fake_id: null,
    });
    const [mode, setMode] = useState(null);
    const [typeOrder, setTypeOrder] = useState(null);
    const [isInitialLoad, setIsInitialLoad] = useState(false);
    const [initialData, setInitialData] = useState(null);
    const [date, setDate] = useState(new Date());
    const [time, setTime] = useState(new Date());
    const [title, setTitle] = useState('');
    const [note, setNote] = useState('');
    const [customerMessage, setCustomerMessage] = useState('');
    const [customerData, setCustomerData] = useState({
        contacts: [],
        objects: [],
    });
    const [contactName, setContactName] = useState('');
    const [contactEmail, setContactEmail] = useState('');
    const [secondary_name, setSecondary_name] = useState('');
    const [secondary_phone, setSecondary_phone] = useState('');
    const [contactPhone, setContactPhone] = useState('');
    const [address, setAddress] = useState('');
    const [zip, setZip] = useState('');
    const [city, setCity] = useState('');

    const [customer, setCustomer] = useState('');
    const [customerQuery, setCustomerQuery] = useState('');
    const [customerShowList, setCustomerShowList] = useState(false);
    const [customerList, setCustomerList] = useState([]);

    const [contact, setContact] = useState('');
    const [contactQuery, setContactQuery] = useState('');
    const [contactShowList, setContactShowList] = useState(false);
    const [contactList, setContactList] = useState([]);

    const [_shippingList, setShippingList] = useState([]);
    const [selectShipping, setSelectShipping] = useState('');

    const [object, setObject] = useState('');
    const [objectQuery, setObjectQuery] = useState('');
    const [objectShowList, setObjectShowList] = useState(false);
    const [objectList, setObjectList] = useState([]);

    useEffect(() => {
        const unsubscribe = navigation.addListener('blur', () => {
            setCustomer(initialState.customer);
            setOrder(initialState.order);
            setMode(null);
            setTypeOrder(null);
            _setSellerCustomers([]);
        });
        return unsubscribe;
    }, [navigation]);

    useEffect(() => {
        isMountedRef.current = true;
        if (isMountedRef.current) {
            _getShippingList();
            if (route.params && route.params.mode) {
                setMode(route.params.mode);
                setTypeOrder(route.params.typeOrder);
                if (route.params.mode === 'edit') {
                    try {
                        setIsInitialLoad(true);
                        setInitialData(route.params.order);
                        getCustomerList(route.params.order.customer.name);
                    } catch (error) {
                        alert(error);
                    }
                }
            }
        }
        return () => {
            isMountedRef.current = false;
        };
    }, [route]);

    useEffect(() => {
        isMountedRef.current = true;
        if (isMountedRef.current) {
            let _objList = customers.map((item: any) => {
                return {
                    label: item.name,
                    value: item.id,
                };
            });
            setCustomerList(_objList);
            setObjectList([]);
            setContactList([]);

            setContact('');
            setContactQuery('');
            setObject('');
            setObjectQuery('');

            if (isInitialLoad) {
                setCustomer(initialData.customer.id ? initialData.customer.id : '');
                setCustomerQuery(
                    initialData.customer.name ? initialData.customer.name : '',
                );
            }
        }
        return () => {
            isMountedRef.current = false;
        };
    }, [customers]);

    useEffect(() => {
        isMountedRef.current = true;
        if (isMountedRef.current) {
            if (customer) {
                let _find = customers.find((item) => {
                    return item.id == customer;
                });
                if (_find) {
                    let _contacts = _find.contacts.map((item) => {
                        return {
                            label: item.name,
                            value: item.id,
                            data: item,
                        };
                    });
                    let _objects = _find.objects.map((item) => {
                        return {
                            label: `${item.code} - ${item.name}`,
                            value: item.id,
                            data: item,
                        };
                    });
                    setContactList(_contacts);
                    setObjectList(_objects);
                    setContact('');
                    setObject('');
                    setCustomerData({
                        contacts: _contacts,
                        objects: _objects,
                    });

                    if (isInitialLoad) {
                        fillInitialData(_contacts);
                    }
                }
            }
        }
        return () => {
            isMountedRef.current = false;
        };
    }, [customer]);

    useEffect(() => {
        isMountedRef.current = true;
        if (isMountedRef.current) {
            updateContactList();
        }
        return () => {
            isMountedRef.current = false;
        };
    }, [contactQuery]);

    useEffect(() => {
        isMountedRef.current = true;
        if (isMountedRef.current) {
            updateObjectList();
        }
        return () => {
            isMountedRef.current = false;
        };
    }, [objectQuery]);

    useEffect(() => {
        isMountedRef.current = true;
        if (isMountedRef.current) {
            let _objList = shippingList.map((item: any) => {
                return {
                    label: item.name,
                    value: item.id,
                };
            });
            setShippingList(_objList);

            if(route.params.mode === 'edit') {
                if(route.params.order?.shipping_id && route.params.order?.shipping_id != '')
                    setSelectShipping(route.params.order?.shipping_id);
                if(route.params.order.time) {
                    const fullDate = new Date();
                    const time = route.params.order.time;
                    const d = moment(fullDate).format('L');
                    const date = moment(d +' '+ time).format();

                    setTime(moment(date).toDate());
                }
            }
        }
        return () => {
            isMountedRef.current = false;
        };
    }, [shippingList]);

    const fillInitialData = (_contacts) => {
        setOrder({
            id: initialData.id,
            fake_id: initialData.fake_id,
        });
        setObject(initialData.object.id);
        setObjectQuery(
            initialData.object.code
                ? `${initialData.object.code} - ${initialData.object.name}`
                : '',
        );
        setNote(initialData.note ? initialData.note : '');
        setCustomerMessage(
            initialData.customer_message ? initialData.customer_message : '',
        );
        setTitle(initialData.title ? initialData.title : '');
        setZip(initialData.zip ? initialData.zip : '');
        setCity(initialData.city ? initialData.city : '');
        setAddress(initialData.address ? initialData.address : '');
        setContactEmail(initialData.contact_email ? initialData.contact_email : '');
        setContactName(initialData.contact_name ? initialData.contact_name : '');
        setContactPhone(initialData.contact_phone ? initialData.contact_phone : '');
        setSecondary_name(initialData.secondary_name ? initialData.secondary_name : '');
        setSecondary_phone(initialData.secondary_phone ? initialData.secondary_phone : '');
        if (initialData.date) {
            let momentDate = moment(initialData.date, 'YYYY-MM-DD');
            let _date = new Date(momentDate.format());
            setDate(_date);
        } else {
            setDate(new Date());
        }
        let _find = _contacts.find((item) => {
            return item.value == initialData.customer_contact_id;
        });
        if (_find) {
            setContact(initialData.customer_contact_id);
            setContactQuery(_find.label);
        }
        setIsInitialLoad(false);
    };

    const saveOrder = () => {
        let _rules: any = { ...validationRules };
        if (contactEmail.length > 0) {
            _rules = {
                ..._rules,
                contactEmail: {
                    presence: { allowEmpty: true },
                    email: true,
                },
            };
        }
        const isValid = validateForm(
            {
                customer,
                object,
                contact,
                note,
                customerMessage,
                title,
                contactName,
                contactEmail,
                contactPhone,
                address,
                zip,
                city,
                selectShipping,
            },
            true,
            _rules,
        );
        if (isValid) {
            let dateFormatted = moment(date).format('YYYY-MM-DD');
            const formData = new FormData();
            if (order.id !== null) {
                formData.append('id', order.id);
            }
            formData.append('object_id', object);
            formData.append('customer_id', customer);
            formData.append('order_customer_contact_id', contact);
            formData.append('note', note);
            formData.append('customer_message', customerMessage);
            formData.append('title', title);
            formData.append('due_date', dateFormatted);
            formData.append('contact_name', contactName);
            formData.append('contact_email', contactEmail);
            formData.append('contact_phone', contactPhone);
            formData.append('secondary_name', secondary_name);
            formData.append('secondary_phone', secondary_phone);
            formData.append('address', address);
            formData.append('zip', zip);
            formData.append('city', city);
            formData.append('shipping_id', selectShipping);
            if(selectShipping === 'm-2955' || selectShipping === 'm-2940')
                formData.append('shipping_time', moment(time).format('HH:mm'));
            _saveOrder(formData);
            navigation.goBack();
        }
    };

    const getCustomerList = (value: any) => {
        if (value.length >= 2) {
            const formData = new FormData();
            formData.append('search', value);
            _getSellerCustomers(formData);
        }
    };

    const updateObjectList = () => {
        let _objectList = customerData.objects;
        if (objectQuery.length > 0) {
            _objectList = customerData.objects.filter((item) => {
                return item.label.toLowerCase().includes(objectQuery.toLowerCase());
            });
        }
        setObjectList(_objectList);
    };

    const updateContactList = () => {
        let _contactList = customerData.contacts;
        if (contactQuery.length > 0) {
            _contactList = customerData.contacts.filter((item) => {
                return item.label.toLowerCase().includes(contactQuery.toLowerCase());
            });
        }
        setContactList(_contactList);
    };

    return (
        <KeyboardAvoidingComponent>
            <View style={styles.container}>
                <View style={common.header}>
                    <TouchableOpacity
                        onPress={() => navigation.goBack()}
                    >
                        <Entypo name='chevron-thin-left' size={34} color={Colors.primary} />
                    </TouchableOpacity>
                    <Text
                        style={{
                            flex: 2,
                            textAlign: 'center',
                            paddingRight: 15,
                            fontSize: 19,
                        }}
                    >
                        {`${t('seller.order_edit')} #${order?.fake_id || order?.id || ''}`}
                    </Text>
                </View>

                {mode === 'edit' && order.id !== null && (
                    <View>
                        <ScrollView bounces={false}>
                            <View style={styles.formWrapper}>
                                <View style={styles.formInner}>
                                    <Autocomplete
                                        value={customerQuery}
                                        items={customerQuery.length > 0 ? customerList : []}
                                        showList={customerShowList}
                                        editable={typeOrder === null || typeOrder === undefined}
                                        width={Platform.OS === 'ios' && width > height ? width - 140 : width - 40}
                                        placeholder={t('seller.search_customer')}
                                        onFocus={() => {
                                            setCustomerShowList(true);
                                            setObjectShowList(false);
                                            setContactShowList(false);
                                        }}
                                        onChange={(value) => {
                                            setCustomerQuery(value);
                                            if (value.length === 0) {
                                                setCustomerList([]);
                                            } else {
                                                getCustomerList(value);
                                            }
                                        }}
                                        onItemSelect={(item) => {
                                            setCustomerQuery(item.label);
                                            setCustomer(item.value);
                                            setCustomerList([]);
                                            setCustomerShowList(false);
                                            validateField('customer', item.value);
                                        }}
                                        error={errors ? errors.customer : null}
                                    />

                                    <Autocomplete
                                        value={objectQuery}
                                        showList={objectShowList}
                                        items={objectList}
                                        placeholder={t('seller.select_object')}
                                        onFocus={() => {
                                            setObjectShowList(true);
                                            setContactShowList(false);
                                            setCustomerShowList(false);
                                        }}
                                        onChange={(value) => {
                                            setObjectQuery(value);
                                        }}
                                        onItemSelect={(item) => {
                                            setObjectQuery(item.label);
                                            setObject(item.value);
                                            setAddress(item.data.address);
                                            setZip(item.data.zip);
                                            setCity(item.data.city);
                                            setObjectList([]);
                                            setObjectShowList(false);
                                            validateField('object', item.value);
                                        }}
                                        error={errors ? errors.object : null}
                                    />

                                    <Autocomplete
                                        value={contactQuery}
                                        items={contactList}
                                        showList={contactShowList}
                                        placeholder={t('seller.select_contact')}
                                        onFocus={() => {
                                            setContactShowList(true);
                                            setObjectShowList(false);
                                            setCustomerShowList(false);
                                        }}
                                        onChange={(value) => {
                                            setContactQuery(value);
                                        }}
                                        onItemSelect={(item) => {
                                            setContactQuery(item.label);
                                            setContact(item.value);
                                            setContactEmail(item.data.email);
                                            setContactPhone(item.data.phone);
                                            setContactName(item.data.name);
                                            setContactList([]);
                                            setContactShowList(false);
                                            validateField('contact', item.value);
                                        }}
                                        error={errors ? errors.contact : null}
                                    />

                                    <DatePicker
                                        value={date}
                                        onChange={(value) => {
                                            setDate(value);
                                        }}
                                        minimumDate={new Date()}
                                    />

                                    <SelectField
                                        value={selectShipping}
                                        onChange={(value) => {
                                            setSelectShipping(value);
                                        }}
                                        items={_shippingList}
                                        placeholder={{
                                            label: t('seller.selectShipping'),
                                            color: Colors.placeholderText,
                                        }}
                                    />

                                    {selectShipping === 'm-2955' || selectShipping === 'm-2940' ? (
                                        <DatePicker
                                            value={time}
                                            onChange={(value) => {
                                                setTime(value);
                                            }}
                                            modeValue='time'
                                        />) : null}

                                    <TextField
                                        style={textInputStyles}
                                        placeholder={t('seller.order_title')}
                                        value={title}
                                        onChange={(value) => {
                                            setTitle(value);
                                        }}
                                        error={errors ? errors.title : null}
                                        validateOnEndEditing={() => {
                                            validateField('title', title);
                                        }}
                                    />

                                    <TextField
                                        style={textareaInputStyles}
                                        multiline={true}
                                        placeholder={t('seller.note')}
                                        value={note}
                                        onChange={(value) => {
                                            setNote(value);
                                        }}
                                        error={errors ? errors.note : null}
                                        validateOnEndEditing={() => {
                                            validateField('note', note);
                                        }}
                                    />

                                    <TextField
                                        style={textareaInputStyles}
                                        multiline={true}
                                        placeholder={t('seller.customer_message')}
                                        value={customerMessage}
                                        onChange={(value) => {
                                            setCustomerMessage(value);
                                        }}
                                        error={errors ? errors.customerMessage : null}
                                        validateOnEndEditing={() => {
                                            validateField('customerMessage', customerMessage);
                                        }}
                                    />

                                    <TextField
                                        style={textInputStyles}
                                        placeholder={t('seller.contact_name')}
                                        value={contactName}
                                        onChange={(value) => {
                                            setContactName(value);
                                        }}
                                        error={errors ? errors.contactName : null}
                                        validateOnEndEditing={() => {
                                            validateField('contactName', contactName);
                                        }}
                                    />

                                    <TextField
                                        style={textInputStyles}
                                        placeholder={t('seller.contact_email')}
                                        value={contactEmail}
                                        onChange={(value) => {
                                            setContactEmail(value);
                                        }}
                                        error={errors ? errors.contactEmail : null}
                                        validateOnEndEditing={() => {
                                            if (contactEmail.length > 0) {
                                                validateField('contactEmail', contactEmail);
                                            }
                                        }}
                                    />

                                    <TextField
                                        style={textInputStyles}
                                        placeholder={t('seller.contact_phone')}
                                        value={contactPhone}
                                        onChange={(value) => {
                                            setContactPhone(value);
                                        }}
                                        error={errors ? errors.contactPhone : null}
                                        validateOnEndEditing={() => {
                                            validateField('contactPhone', contactPhone);
                                        }}
                                    />

                                    <TextField
                                        style={textInputStyles}
                                        placeholder={t('seller.secondary_name')}
                                        value={secondary_name}
                                        onChange={(value) => {
                                            setSecondary_name(value);
                                        }}
                                        error={errors ? errors.contactName : null}
                                        validateOnEndEditing={() => {
                                            validateField('contactName', secondary_name);
                                        }}
                                    />

                                    <TextField
                                        style={textInputStyles}
                                        placeholder={t('seller.secondary_phone')}
                                        value={secondary_phone}
                                        onChange={(value) => {
                                            setSecondary_phone(value);
                                        }}
                                        error={errors ? errors.contactPhone : null}
                                        validateOnEndEditing={() => {
                                            validateField('contactPhone', secondary_phone);
                                        }}
                                    />

                                    <TextField
                                        style={textInputStyles}
                                        placeholder={t('seller.address')}
                                        value={address}
                                        onChange={(value) => {
                                            setAddress(value);
                                        }}
                                        error={errors ? errors.address : null}
                                        validateOnEndEditing={() => {
                                            validateField('address', address);
                                        }}
                                    />

                                    <TextField
                                        style={textInputStyles}
                                        placeholder={t('seller.zip')}
                                        value={zip}
                                        onChange={(value) => {
                                            setZip(value);
                                        }}
                                        error={errors ? errors.zip : null}
                                        validateOnEndEditing={() => {
                                            validateField('zip', zip);
                                        }}
                                    />

                                    <TextField
                                        style={textInputStyles}
                                        placeholder={t('seller.city')}
                                        value={city}
                                        onChange={(value) => {
                                            setCity(value);
                                        }}
                                        error={errors ? errors.city : null}
                                        validateOnEndEditing={() => {
                                            validateField('city', city);
                                        }}
                                    />

                                    <Button
                                        text={t('common.save')}
                                        onPress={() => {
                                            saveOrder();
                                        }}
                                        style={{
                                            fontWeight: '700',
                                            fontSize: 22,
                                        }}
                                    />
                                </View>
                            </View>
                        </ScrollView>
                    </View>
                )}
            </View>
        </KeyboardAvoidingComponent>
    );
};

EditOrder.propTypes = {
    navigation: PropTypes.object.isRequired,
    route: PropTypes.object.isRequired,
    _getOrderInfo: PropTypes.func,
    _saveOrder: PropTypes.func,
    _getShippingList: PropTypes.func,
    _setLoadingVisible: PropTypes.func,
    _sellerApprove: PropTypes.func,
    _sellerCancel: PropTypes.func,
    shippingList: PropTypes.array,
    _sellerUpdateOrderItems: PropTypes.func,
    curOrderInfo: PropTypes.object,
};

const validationRules = {
    customer: {
        presence: { allowEmpty: false },
    },
    object: {
        presence: { allowEmpty: false },
    },
    contact: {
        presence: { allowEmpty: false },
    },
    title: {
        presence: { allowEmpty: true },
    },
    note: {
        presence: { allowEmpty: true },
    },
    customerMessage: {
        presence: { allowEmpty: true },
    },
    contactName: {
        presence: { allowEmpty: false },
    },
    contactPhone: {
        presence: { allowEmpty: true },
    },
    address: {
        presence: { allowEmpty: false },
    },
    zip: {
        presence: { allowEmpty: false },
    },
    city: {
        presence: { allowEmpty: false },
    },
    selectShipping: {
        presence: { allowEmpty: false },
    }
};

export default connect(
    mapStateToProps,
    mapDispatchToProps,
)(withValidation(EditOrder, validationRules));
