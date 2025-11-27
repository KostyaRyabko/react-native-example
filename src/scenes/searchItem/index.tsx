import React, {useEffect, useRef, useState} from 'react';
import {connect} from 'react-redux';
import PropTypes from 'prop-types';
import {
    SafeAreaView,
    View,
    Text,
    Dimensions,
    TouchableOpacity,
    FlatList, useWindowDimensions, Platform,
} from 'react-native';
import {FontAwesome, MaterialCommunityIcons, MaterialIcons} from '@expo/vector-icons';

import LocalizationContext from '../../context/LocalizationContext';

import {useStyle} from './style';
import {useCommonStyle} from '../../styles';
import {Colors} from '../../styles';

import KeyboardAvoidingComponent from '../../components/KeyboardAvoidingComponent';
import TextField from '../../components/TextField';
import CheckboxField from '../../components/CheckboxField';

import {searchItem, setSearchResult} from '../../actions/search';


const mapStateToProps = (state) => {
    return {
        searchResult: state.search.searchResult,
        user: state.auth.user,
    };
};

const mapDispatchToProps = (dispatch: any) => {
    return {
        _searchItem: (value: any) => dispatch(searchItem(value)),
        _setSearchResult: (value: any) => dispatch(setSearchResult(value)),
    };
};

const SearchItemScreen = ({
                              navigation,
                              _searchItem,
                              searchResult,
                              _setSearchResult,
                              user,
                          }) => {
    const {width, height} = useWindowDimensions();
    const {styles} = useStyle();
    const {common} = useCommonStyle();
    const {t} = React.useContext(LocalizationContext);
    const isMountedRef = useRef(false);

    const [search, setSearch] = useState('');
    const [isTool, setIsTool] = useState(true);
    const [isMaterial, setIsMaterial] = useState(true);
    const [isLoan, setIsLoan] = useState(true);

    useEffect(() => {
        if (!isLoan && !isMaterial && !isTool) {
            _setSearchResult([]);
        } else {
            searchItems();
        }
    }, [isLoan, isMaterial, isTool]);

    const getItemType = (item: any) => {
        if (item.type === 'tool') return 'V';
        if (item.type === 'material') return 'M';
        if (item.type === 'loan') return 'H';
    };

    const getItemIcon = (item: any) => {
        if (item.type === 'tool') {
            if (item.isOnLager === false) {
                return <FontAwesome name='check' size={17} color={Colors.red}/>;
            }
            if (item.isOnLager === true) {
                return <FontAwesome name='check' size={17} color={Colors.green}/>;
            }
        }

        if (item.type === 'material' || item.type === 'loan') {
            if (item.restStock > 0) {
                return <FontAwesome name='check' size={17} color={Colors.green}/>;
            }
            if (item.restStock < 0) {
                return <FontAwesome name='check' size={17} color={Colors.orange}/>;
            }
            if (item.onStock <= 0) {
                return <FontAwesome name='check' size={17} color={Colors.red}/>;
            }
        }

        return <FontAwesome name='check' size={17} color={Colors.darkGray}/>;
    };

    const searchItems = () => {
        if (search.length >= 3) {
            let types: any[] = [];
            if (isTool) {
                types.push('tool');
            }
            if (isMaterial) {
                types.push('material');
            }
            if (isLoan) {
                types.push('loan');
            }
            const formData = new FormData();
            formData.append('search', search);
            formData.append('types', types.join(','));
            _searchItem(formData);
        } else {
            _setSearchResult([]);
        }
    };

    const openItemScreen = (item: any) => {
        if (item.type === 'tool') {
            navigation.navigate('ToolItemScreen', {
                item,
            });
        }
        if (item.type === 'material' || item.type === 'loan') {
            navigation.navigate('MatLoanItemScreen', {
                item,
            });
        }
    };

    return (
        <KeyboardAvoidingComponent>
            <SafeAreaView style={styles.containerWrapper}>
                <View style={styles.container}>
                    <View style={{...styles.row, ...common.header, marginBottom: 20}}>
                        <Text style={styles.headerTitle}>{t('search_item.title')}</Text>
                        <View style={styles.rowBlock}>
                            {/*{user?.can_invent_stock && (*/}
                                <TouchableOpacity
                                    onPress={() => {
                                        navigation.navigate('QRCodeScannerScreen', {
                                            type: 'invent',
                                        });
                                    }}
                                >
                                    <MaterialIcons
                                        name="inventory"
                                        size={34}
                                        color={Colors.primaryAccent}/>
                                </TouchableOpacity>
                            {/*)}*/}

                            <TouchableOpacity
                                onPress={() => {
                                    navigation.navigate('QRCodeScannerScreen', {
                                        type: 'search',
                                    });
                                }}
                            >

                                <MaterialCommunityIcons
                                    name='qrcode-scan'
                                    size={34}
                                    color={Colors.primaryAccent}
                                />
                            </TouchableOpacity>
                        </View>
                    </View>


                    <TextField
                        placeholder={t('search_item.search')}
                        value={search}
                        onChange={(val) => setSearch(val)}
                        width={Platform.OS === 'ios' && width > height ? width - 140 : width - 40}
                        onEndEditing={() => {
                            searchItems();
                        }}
                    />

                    <View style={styles.searchTypes}>
                        <CheckboxField
                            style={styles.checkbox}
                            wrapperStyle={styles.checkboxWrapper}
                            value={isTool}
                            label={t('search_item.tool')}
                            onChange={() => {
                                setIsTool(!isTool);
                            }}
                        />

                        <CheckboxField
                            style={styles.checkbox}
                            wrapperStyle={styles.checkboxWrapper}
                            value={isMaterial}
                            label={t('search_item.material')}
                            onChange={() => {
                                setIsMaterial(!isMaterial);
                            }}
                        />

                        <CheckboxField
                            style={styles.checkbox}
                            wrapperStyle={styles.checkboxWrapper}
                            value={isLoan}
                            label={t('search_item.loan')}
                            onChange={() => {
                                setIsLoan(!isLoan);
                            }}
                        />
                    </View>

                    <FlatList
                        bounces={false}
                        style={styles.searchContainer}
                        data={searchResult}
                        ListEmptyComponent={
                            <View style={styles.mh20}>
                                <Text style={styles.noResult}>
                                    {t('search_item.start_search')}
                                </Text>
                            </View>
                        }
                        keyExtractor={(item) => item.id.toString()}
                        renderItem={({item}) => {
                            return (
                                <TouchableOpacity
                                    key={item.id}
                                    style={styles.searchItem}
                                    onPress={() => {
                                        openItemScreen(item);
                                    }}
                                >
                                    <View style={styles.statusCheck}>{getItemIcon(item)}</View>
                                    <View style={styles.itemData}>
                                        <View style={styles.itemDataInner}>
                                            <Text
                                                style={styles.itemName}
                                            >{`${item.code} - ${item.name}`}</Text>
                                        </View>

                                        {(item.type === 'material' || item.type === 'loan') && (
                                            <View style={styles.itemDataInner}>
                                                <Text style={styles.dataCount}>
                                                    {t('search_item.lager')}: {item.onStock}
                                                </Text>
                                                <Text style={styles.dataCount}>
                                                    {t('search_item.rest')}: {item.restStock}
                                                </Text>
                                            </View>
                                        )}

                                        {item.type === 'tool' && item.isOnLager === false && (
                                            <View style={styles.itemDataInner}>
                                                <Text style={styles.dataCount}>
                                                    {t('search_item.object')}: {item.positionName}
                                                </Text>
                                            </View>
                                        )}

                                        {item.type === 'tool' && item.isOnLager === true && (
                                            <View style={styles.itemDataInner}>
                                                <Text style={styles.dataCount}>
                                                    {t('search_item.lager')}: {item.positionName}
                                                </Text>
                                            </View>
                                        )}
                                    </View>
                                    <View style={styles.typeIcon}>
                                        <Text style={styles.typeIconText}>{getItemType(item)}</Text>
                                    </View>
                                </TouchableOpacity>
                            );
                        }}
                    />
                </View>
            </SafeAreaView>
        </KeyboardAvoidingComponent>
    );
};

SearchItemScreen.propTypes = {
    _logout: PropTypes.func,
    searchResult: PropTypes.array,
};

export default connect(mapStateToProps, mapDispatchToProps)(SearchItemScreen);
