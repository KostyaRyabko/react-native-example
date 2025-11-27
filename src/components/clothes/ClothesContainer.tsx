import React, {memo, useState} from 'react';
import {View, ScrollView} from 'react-native';

import LocalizationContext from "../../context/LocalizationContext";
import {useClothesCommonStyle} from "../../styles/clothesCommon";

interface Props {
    children: any;
}

const ClothesContainer = ({children}: Props): JSX.Element => {
    const {styles} = useClothesCommonStyle();

    return <ScrollView style={styles.list} contentContainerStyle={{flexGrow: 1}} bounces={false}>
        <View style={styles.listContent}>
            {children}
        </View>
    </ScrollView>
};

export default memo(ClothesContainer);
