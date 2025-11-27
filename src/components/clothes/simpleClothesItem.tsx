import React, {memo, useState} from 'react';
import {View, Text, TouchableOpacity, Image} from 'react-native';

import LocalizationContext from "../../context/LocalizationContext";
import {useClothesCommonStyle} from "../../styles/clothesCommon";
import {FontAwesome} from "@expo/vector-icons";
import CheckboxField from "../CheckboxFieldNew";
import {totalInReceivers} from "../../utils";

interface Props {
    item: object;
    order: object;
    key: string;
    handleCheckboxChange: (value) => any;
    setModalReceivers: (value) => any;
}

const SimpleClothesItem = ({key, item, order, handleCheckboxChange, setModalReceivers}: Props): JSX.Element => {
    const {styles} = useClothesCommonStyle();
    const {t} = React.useContext(LocalizationContext);

    return <View key={key} style={styles.item}>
        <View
            style={styles.rowSpaceBetween}>
            <Text style={{...styles.title, maxWidth: '80%'}}>{item.name}</Text>
            <FontAwesome style={{paddingBottom: 12}} name="circle" size={10}
                         color={item.noticeStatus === 0 ? '#649E31' : item.noticeStatus === 1 ? '#EFBE29' : '#DD3D3B'}/>
        </View>
        <View
            style={{
                ...styles.rowSpaceBetween,
                marginBottom: 8
            }}>
            <Text style={styles.noteText}>
                {item?.shelf && (
                    <>
                        {`${t('clothes.shelf')}: `}
                        <Text style={styles.noteBoldText}>{item.shelf?.name}</Text>
                    </>
                )}
            </Text>
            <Text style={styles.noteText}>
                {`${t('clothes.inWarehouse')}: `}
                <Text style={styles.noteBoldText}>{item?.whAmount || '0'}</Text>
            </Text>
        </View>
        <View style={styles.rowSpaceBetween}>
            <CheckboxField
                style={styles.checkbox}
                wrapperStyle={[styles.checkboxWrapper]}
                labelStyle={{fontSize: 16}}
                value={item.isChecked}
                onChange={() => handleCheckboxChange(item.id)}
                label={t('clothes.picked')}
            />
            <TouchableOpacity onPress={() => {
                setModalReceivers({
                    open: true,
                    modalCompany: item.name,
                    modalName: item.name,
                    receivers: order?.clothAggregated[item.id].receivers,
                    type: 'list',
                });
            }}
            >
                <View
                    style={{...styles.buttonPreviewMini, marginVertical: 16}}>
                    <Image
                        source={require('../../assets/images/clothes/people.png')}
                        style={styles.iconLittleSize}/>
                    <Text
                        style={styles.buttonPreviewText}>{`${t('clothes.receivers')}: ${totalInReceivers(order?.clothAggregated[item.id].receivers)}`}</Text>
                </View>
            </TouchableOpacity>
        </View>
    </View>
};

export default memo(SimpleClothesItem);
