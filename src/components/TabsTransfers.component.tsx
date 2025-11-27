import React, {useState, useRef, useEffect, memo} from 'react';
import {View, Text, TouchableOpacity, Image, ScrollView} from 'react-native';

import {useClothesCommonStyle} from '../styles/clothesCommon';
import {Colors} from '../styles';
import LocalizationContext from '../context/LocalizationContext';

interface TabProps {
    title: string;
    value: string;
}

interface ComponentProps {
    tabs: TabProps[];
    icons: object;
    contentStyle: object;
    activeTab: string;
    currentCount: object;
    shadowTab: string;
    onSelect: (value: string) => any;
}

const Tabs = ({activeTab, tabs, onSelect, shadowTab, currentCount, icons, contentStyle}: ComponentProps): JSX.Element => {
    const {t} = React.useContext(LocalizationContext);
    const {common} = useClothesCommonStyle();
    const scrollViewRef = useRef(null);

    useEffect(() => {
        const activeTabIndex = tabs.findIndex(tab => tab.value === activeTab);

        if (scrollViewRef.current) {
            if (activeTabIndex >= 3) {
                scrollViewRef.current.scrollToEnd({ animated: true });
            } else {
                scrollViewRef.current.scrollTo({ x: 0, animated: true });
            }
        }
    }, [activeTab, tabs]);

    return (
        <ScrollView
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            style={common.tabsTransfers}
            contentContainerStyle={contentStyle}
            ref={scrollViewRef}
        >
            {tabs.map(({value, title}: TabProps, index) => {
                return (
                    <View style={{position: 'relative'}}>
                        <View style={{
                            position: 'absolute',
                            top: 6,
                            right: 6,
                            borderWidth: activeTab === value ? 0 : 0.7,
                            backgroundColor: '#fff',
                            borderColor: '#D2DEEF',
                            borderRadius: 100,
                            width: 20,
                            height: 20,
                            justifyContent: 'center',
                            alignItems: 'center',
                            zIndex: 1
                        }}>
                            <Text style={{
                                color: '#4A6671',
                                fontSize: 10
                            }}>{currentCount !== null ? currentCount[value] : '0'}</Text>
                        </View>
                        <TouchableOpacity
                            key={title}
                            style={[
                                common.tabTransfers,
                                {
                                    backgroundColor: shadowTab === value ? Colors.lightGrayAccent : 'transparent',
                                    maxWidth: value === 'notEnoughProducts' ? 120 : 100,
                                },
                                activeTab === value ? common.tabActive : {},
                            ]}
                            onPress={() => onSelect(value)}
                        >
                            <View style={{justifyContent: 'center', alignItems: 'center'}}>
                                <Image source={icons[value]}
                                       style={{width: 20, height: 20, resizeMode: 'contain'}}/>
                                <Text style={{...common.tabText, paddingTop: 8}}>{t(title)}</Text>
                            </View>
                        </TouchableOpacity>
                    </View>
                );
            })}
        </ScrollView>
    );
};

export default memo(Tabs);
