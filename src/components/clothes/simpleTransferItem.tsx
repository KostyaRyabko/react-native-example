import React, {memo} from 'react';
import {View, Text, Image, TextInput} from 'react-native';

import LocalizationContext from "../../context/LocalizationContext";
import {useClothesCommonStyle} from "../../styles/clothesCommon";
import {FontAwesome} from "@expo/vector-icons";
import CheckboxField from "../CheckboxFieldNew";

interface Props {
    item: object;
    order: object;
    key: string;
    handleCheckboxChange: (value) => any;
    setModalReceivers: (value) => any;
}

const SimpleTransferItem = ({key, item, order, handleCheckboxChange}: Props): JSX.Element => {
    const {styles, textInputStyles} = useClothesCommonStyle();
    const {t} = React.useContext(LocalizationContext);

    return <View key={key} style={styles.item}>
        <View
            style={styles.rowSpaceBetween}>
            <Text
                style={styles.title}>{`${t('clothes.size')}: ${item.name}`}</Text>
            <FontAwesome style={{paddingBottom: 12}} name="circle" size={10}
                         color={item.onStock >= item.amount ? '#649E31' : (item.onStock <= item.amount && item.onStock > 0) ? '#EFBE29' : '#DD3D3B'}/>
        </View>
        <View
            style={{
                ...styles.rowSpaceBetween,
                marginVertical: 8
            }}>
            <Text style={styles.noteText}>
                {item.shelfName && (
                    <>
                        {`${t('clothes.shelf')}: `}
                        <Text style={styles.noteBoldText}>{item.shelfName}</Text>
                    </>
                )}
            </Text>
            <Text style={styles.noteText}>
                {`${t('clothes.inWarehouse')}: `}
                <Text style={styles.noteBoldText}>{item.onStock || '0'}</Text>
            </Text>
        </View>
        {order.status !== 13 ? (
            <View
                style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                <CheckboxField
                    style={styles.checkbox}
                    wrapperStyle={[styles.checkboxWrapper]}
                    labelStyle={{fontSize: 16}}
                    value={item.isChecked}
                    onChange={() => handleCheckboxChange(item.id)}
                    label={t('clothes.picked')}
                />
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                    <Text
                        style={styles.noteText}>{t('clothes.quantity')}:</Text>
                    <TextInput
                        editable={false}
                        style={{
                            ...textInputStyles.inputDisabled,
                            marginLeft: 16
                        }}
                        keyboardType='numeric'
                        value={String(item.amount)}
                    />
                </View>
            </View>
        ) : (
            <View
                style={{flexDirection: 'row', justifyContent: 'space-between'}}>
                <View style={{
                    flexDirection: 'row',
                    paddingVertical: 6,
                    alignItems: 'center'
                }}>
                    <Image
                        style={styles.iconAction}
                        source={require('../../assets/images/clothes/transfersOrderedTab.png')}
                    />
                    <Text
                        style={{color: '#4A6671'}}>{`${t('clothes.ordered')}: ${item?.amount}`}</Text>
                </View>
                <View style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                    paddingVertical: 6
                }}>
                    <Image
                        style={styles.iconAction}
                        source={require('../../assets/images/clothes/transfersDeliveredTab.png')}
                    />
                    <Text style={{color: '#4A6671'}}>{t('clothes.delivered')}: {item?.amount}</Text>
                </View>
            </View>
        )}
    </View>;
};

export default memo(SimpleTransferItem);
