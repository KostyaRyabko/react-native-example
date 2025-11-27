import React, {useEffect, useRef, useState} from 'react';
import propTypes from 'prop-types';
import {
    StyleSheet,
    Dimensions,
    TextInput,
    Text,
    View,
    FlatList,
    TouchableOpacity, TouchableWithoutFeedback, useWindowDimensions, Platform, Image,
} from 'react-native';
import {Colors, Typography, errorMessage, containerWidth} from '../styles';
import {MaterialCommunityIcons} from '@expo/vector-icons';
import {ScrollView} from 'react-native-gesture-handler';
import OutsidePressHandler from 'react-native-outside-press';
import {orderStyle} from "../scenes/clothesInPrinting/style";

const useStyle = (window) => {
    const styles = StyleSheet.create({
        inputWrapper: {
            position: 'relative',
            alignItems: 'center',
            zIndex: 1
        },
        formInput: {
            position: 'relative',
            ...Typography.interRegular,
            ...containerWidth,
            height: 45,
            borderWidth: 1,
            borderRadius: 4,
            borderColor: Colors.lightGray,
            backgroundColor: Colors.white,
            color: Colors.darkGray,
            textDecorationLine: 'none',
            fontSize: 14,
            lineHeight: 20,
            paddingHorizontal: 16,
            paddingVertical: 10,
            paddingRight: 40,
            zIndex: 2,
        },
        errorMessage: {
            ...errorMessage,
            marginTop: 7,
        },
        icon: {
            position: 'absolute',
            top: 5,
            right: 5,
        },
        searchDropbox: {
            marginTop: 5,
            borderColor: '#D2DEEF',
            borderWidth: 0.5,
            minHeight: 50,
            maxHeight: 160,
            width: Platform.OS === 'ios' && window.width > window.height ? window.width - 140 : window.width - 95,
            zIndex: 999999,
            backgroundColor: Colors.white,
            borderRadius: 10,
            shadowColor: Colors.black,
            shadowOffset: {
                width: 0,
                height: 0,
            },
            shadowOpacity: 0.1,
            shadowRadius: 8,
            padding: 10,
            elevation: 5,
        },
        wrapper: {
            marginBottom: 16,
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1,
            position: 'relative'
        },
        searchResultItem: {
            paddingVertical: 7,
            borderBottomWidth: 0.5,
            borderColor: '#D2DEEF',
            flexDirection: 'row',
            alignItems: 'center',
        },
        searchResultItemText: {
            ...Typography.interRegular,
            fontSize: 13,
            lineHeight: 21,
            color: Colors.black,
            width: '92%',
        },
    });
    return {styles};
};

const Autocomplete = ({
                          initValue,
                          items,
                          error,
                          placeholder,
                          onBlur,
                          onChange,
                          onItemSelect,
                          onEndEditing,
                          onFocus,
                          validateOnEndEditing,
                          style,
                          width,
                      }) => {
    const [borderColor, setBorderColor] = useState({
        borderColor: Colors.lightGray,
    });
    const window = useWindowDimensions();
    const {styles} = useStyle(window);
    const {textInputStyles} = orderStyle();
    const [findItems, setFindItems] = useState(items);
    const refInput = useRef();
    const [showCurList, setShowCurList] = useState(false);
    const [selectValue, setSelectValue] = useState('');
    const [customShelf, setCustomShelf] = useState('');
    const inputWidth = width ? {width} : {...containerWidth};
    const searchDropboxWidth = width
        ? {width: parseInt(width) - 10}
        : {width: window.width - 50};

    useEffect(() => {
        if (initValue != '') {
            if (initValue === 'Klädlager') {
                setCustomShelf(initValue);
            }
            setSelectValue(initValue);
        }
    }, [initValue]);
    useEffect(() => {
        setFindItems(items);
    }, [items]);

    const _onChange = (_value) => {
        setSelectValue(_value);
        let _findItems = items.filter(
            suggestion =>
                suggestion.label.toLowerCase().indexOf(_value.toLowerCase()) > -1
        );
        setFindItems(_findItems);
        onChange(_value);
    };

    const _onEndEditing = (event) => {
        onEndEditing();
        if (event.nativeEvent.text.length > 0) {
            validateOnEndEditing();
        }
    };

    const _onFocus = () => {
        setShowCurList(true);
        setBorderColor({borderColor: Colors.primary});
        onFocus();
    };

    const _onBlur = () => {
        setBorderColor({borderColor: Colors.lightGray});
        onBlur();
    };

    const onSearchResultSelect = (item) => {
        setSelectValue(item.label);
        onItemSelect(item);
        setShowCurList(false);
    };

    const list = () => {
        return findItems.map((item) => {
            const isSelected = item.label === selectValue;
            return (
                <TouchableOpacity
                    key={item.id}
                    style={styles.searchResultItem}
                    onPress={() => {
                        onSearchResultSelect(item);
                    }}
                >
                    <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
                        <Text numberOfLines={1} style={styles.searchResultItemText}>
                            {item.label}
                        </Text>
                        {isSelected && (
                            <Image source={require('../assets/images/clothes/check.png')}
                                   style={{width: 16, height: 16}}/>
                        )}
                    </View>
                </TouchableOpacity>
            );
        });
    };

    return (
        <OutsidePressHandler onOutsidePress={() => {
            setShowCurList(false);
            refInput.current.blur();
        }}>
            <View style={styles.wrapper}>
                <View style={styles.inputWrapper}>
                    <View style={[inputWidth]}>
                        <TextInput
                            ref={refInput}
                            style={[styles.formInput, style.input, borderColor, inputWidth, {zIndex: 0}]}
                            autoCapitalize='none'
                            secureTextEntry={false}
                            keyboardType='visible-password'
                            value={selectValue}
                            onChangeText={_onChange}
                            onBlur={_onBlur}
                            onFocus={_onFocus}
                            onEndEditing={_onEndEditing}
                            onSubmitEditing={() => setShowCurList(false)}
                            placeholder={placeholder}
                            placeholderTextColor={Colors.placeholderText}
                        />
                        <TouchableWithoutFeedback onPress={() => refInput.current.focus()}>
                            <View style={styles.icon}>
                                <MaterialCommunityIcons
                                    name='menu-down'
                                    size={32}
                                    color={Colors.darkGray}
                                />
                            </View>
                        </TouchableWithoutFeedback>
                    </View>
                </View>
                {items.length > 0 && showCurList && findItems.length > 0 && (
                    <View style={{...styles.searchDropbox, paddingBottom: 50}}>
                        <ScrollView bounces={false}>{list()}</ScrollView>
                        <View style={{
                            position: 'absolute',
                            bottom: 0,
                            width: '100%',
                            height: '50%',
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'center'
                        }}>
                            <TextInput
                                placeholder={'Other'}
                                placeholderTextColor='#B5C2D2'
                                style={{...textInputStyles.input, width: '90%', marginLeft: 10}}
                                value={customShelf}
                                onChangeText={setCustomShelf}
                                onSubmitEditing={() => {
                                    if (customShelf.trim()) {
                                        onSearchResultSelect({id: 'custom', label: customShelf.trim()});
                                    }
                                }}
                            />
                            {customShelf.trim() === selectValue && (
                                <Image source={require('../assets/images/clothes/check.png')}
                                       style={{width: 16, height: 16}}/>
                            )}
                        </View>
                    </View>
                )}

                {error && (
                    <Text style={[styles.errorMessage, style.error, inputWidth]}>
                        {error.join(', ')}
                    </Text>
                )}
            </View>
        </OutsidePressHandler>
    );
};

Autocomplete.propTypes = {
    onItemSelect: propTypes.func.isRequired,
    onBlur: propTypes.func,
    onEndEditing: propTypes.func,
    onFocus: propTypes.func,
    initValue: propTypes.string,
    onChange: propTypes.func,
    validateOnEndEditing: propTypes.func,
    items: propTypes.array.isRequired,
    error: propTypes.oneOfType([propTypes.any, propTypes.string]),
    placeholder: propTypes.string,
    style: propTypes.object,
    width: propTypes.number,
};

Autocomplete.defaultProps = {
    error: null,
    onBlur: () => {
    },
    onItemSelect: () => {
    },
    onEndEditing: () => {
    },
    onFocus: () => {
    },
    validateOnEndEditing: () => {
    },
    style: {},
    placeholder: '',
    showList: true,
    initValue: '',
};

export default Autocomplete;
