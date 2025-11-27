import React, {memo} from 'react';
import {Text, TouchableOpacity, View} from 'react-native';

import {useClothesCommonStyle} from "../../styles/clothesCommon";

interface Props {
    isAllChecked: any;
    confirmText: string;
    confirm: () => any;
}

const FooterClothes = ({isAllChecked, confirm, confirmText}: Props): JSX.Element => {
    const {styles} = useClothesCommonStyle();

    return <View style={styles.footer}>
        <TouchableOpacity
            disabled={!isAllChecked}
            style={[
                isAllChecked ? styles.button : styles.buttonDisabled,
            ]}
            onPress={confirm}
        >
            <Text style={[
                isAllChecked ? styles.buttonTitle : styles.buttonDisabledTitle
            ]}>
                {confirmText}
            </Text>
        </TouchableOpacity>
    </View>
};

export default memo(FooterClothes);
