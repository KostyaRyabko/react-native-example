import React, {useState, memo} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';

import {useClothesCommonStyle} from '../styles/clothesCommon';
import {Colors} from '../styles';
import LocalizationContext from '../context/LocalizationContext';

interface TabProps {
    title: string;
    value: string;
}

interface ComponentProps {
    tabs: TabProps[];
    activeTab: string;
    shadowTab: string;
    onSelect: (value: string) => any;
}

const Tabs = ({activeTab, tabs, onSelect, shadowTab}: ComponentProps): JSX.Element => {
    const {t} = React.useContext(LocalizationContext);
    const {common} = useClothesCommonStyle();
    return (
        <View style={common.tabs}>
            {tabs.map(({value, title}: TabProps, index) => {
                const isFirst = index === 0;
                const isLast = index === tabs.length - 1;
                const borderRadiusStyle = isFirst
                    ? {borderTopLeftRadius: 6, borderBottomLeftRadius: 6}
                    : isLast
                        ? {borderTopRightRadius: 6, borderBottomRightRadius: 6}
                        : {};

                return (
                    <TouchableOpacity
                        key={title}
                        style={[
                            {backgroundColor: shadowTab === value ? Colors.lightGrayAccent : 'transparent'},
                            common.tab,
                            activeTab === value ? common.tabActive : {},
                            borderRadiusStyle
                        ]}
                        onPress={() => onSelect(value)}
                    >
                        <Text numberOfLines={1} style={common.tabText}>{t(title)}</Text>
                    </TouchableOpacity>
                );
            })}

        </View>
    );
};

export default memo(Tabs);
