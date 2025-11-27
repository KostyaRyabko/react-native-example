import React, {memo, useState} from 'react';
import {View, Text, TouchableOpacity, Image, TouchableWithoutFeedback} from 'react-native';

import LocalizationContext from "../../context/LocalizationContext";
import {Menu} from "react-native-material-menu";
import {useClothesCommonStyle} from "../../styles/clothesCommon";

interface Props {
    navigation: object;
    order: object;
    isGallery: boolean;
    onOpenGallery: () => any;
}

const HeadActionsClothes = ({navigation, order, onOpenGallery, isGallery}: Props): JSX.Element => {
    const [visible, setVisible] = useState(false);
    const {styles} = useClothesCommonStyle();
    const {t} = React.useContext(LocalizationContext);

    const toggleMenu = () => setVisible(!visible);

    return <View style={styles.headerNav}>
        <TouchableOpacity
            style={styles.headerBtn}
            onPress={() => {
                navigation.navigate('ClotheListScreen');
            }}
        >
            <Image source={require('../../assets/images/clothes/arrow_back.png')}
                   style={{width: 24, height: 24}}/>
        </TouchableOpacity>
        <View style={{flexDirection: 'row'}}>
            {isGallery ? (
                <TouchableOpacity
                    style={[styles.headerBtn, {marginRight: 10, paddingHorizontal: 5}]}
                    onPress={onOpenGallery}
                >
                    <Image source={require('../../assets/images/clothes/images.png')}
                           style={{width: 24, height: 24}}/>
                </TouchableOpacity>
            ) : (
                <TouchableOpacity
                    style={[styles.headerBtn, {marginRight: 10, paddingHorizontal: 5}]}
                    onPress={toggleMenu}
                >
                    <Image source={require('../../assets/images/clothes/edit.png')}
                           style={{width: 24, height: 24}}/>
                    <Menu
                        visible={visible}
                        onRequestClose={toggleMenu}
                        style={{width: '60%'}}
                    >
                        <TouchableWithoutFeedback  onPress={() => {
                            navigation.navigate('ClothesEditScreen', {
                                order: order,
                            });
                            toggleMenu();
                        }}>
                            <View style={styles.menuItem}>
                                <Image
                                    source={require('../../assets/images/clothes/boxOutline.png')}
                                    style={styles.menuIcon}/>
                                <Text
                                    style={styles.menuItemText}>{t('clothes.editOrderItems')}</Text>
                            </View>
                        </TouchableWithoutFeedback>
                        <TouchableWithoutFeedback onPress={() => {
                            navigation.navigate('EditOrderScreen', {
                                mode: 'edit',
                                typeOrder: 'clothes',
                                order,
                            });
                            toggleMenu();
                        }}>
                            <View style={styles.menuItem}>
                                <Image source={require('../../assets/images/clothes/deliveryOutline.png')}
                                       style={styles.menuIcon}/>
                                <Text
                                    style={styles.menuItemText}>{t('clothes.editDeliveryInfo')}</Text>
                            </View>
                        </TouchableWithoutFeedback>
                    </Menu>
                </TouchableOpacity>
            )}

            <TouchableOpacity
                style={[styles.headerBtn, {marginRight: 10, paddingHorizontal: 5}]}
                onPress={() => {
                    navigation.navigate('OrderHistoryScreen', {
                        orderId: order.id,
                    });
                }}
            >
                <Image source={require('../../assets/images/clothes/history.png')}
                       style={{width: 24, height: 24}}/>
            </TouchableOpacity>
        </View>
    </View>
};

export default memo(HeadActionsClothes);
