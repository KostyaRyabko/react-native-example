import React, { useState, memo } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

import { useCommonStyle } from '../styles';
import LocalizationContext from '../context/LocalizationContext';

interface TabProps {
  title: string;
  value: string;
}

interface ComponentProps {
  tabs: TabProps[];
  activeTab: string;
  onSelect: (value: string) => any;
}

// refactor all of tabs to make one reusalbe componentn across all pages
const Tabs = ({ activeTab, tabs, onSelect }: ComponentProps): JSX.Element => {
  const {common} = useCommonStyle();
  const { t } = React.useContext(LocalizationContext);

  return (
    <View style={common.tabs}>
      {tabs.map(({ value, title }: TabProps) => {
        return (
          <TouchableOpacity
            key={title}
            style={[common.tab, activeTab === value ? common.tabActive : {}]}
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
