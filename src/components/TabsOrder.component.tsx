import React, {useState, memo} from 'react';
import {View, Text, TouchableOpacity} from 'react-native';

import {Colors, useCommonStyle} from '../styles';
import LocalizationContext from '../context/LocalizationContext';
import {lightGrayAccent} from "../styles/colors";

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

// refactor all of tabs to make one reusalbe componentn across all pages
const Tabs = ({activeTab, tabs, onSelect, shadowTab}: ComponentProps): JSX.Element => {
    const {t} = React.useContext(LocalizationContext);
    const {common} = useCommonStyle();
    return (
        <View style={common.tabs}>
            {tabs.map(({value, title}: TabProps) => {
                return (
                    <TouchableOpacity
                        key={title}
                        style={[
                            {backgroundColor: shadowTab === value ? Colors.lightGrayAccent : 'transparent'},
                            common.tab,
                            activeTab === value ? common.tabActive : {}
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
