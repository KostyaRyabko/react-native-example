import React from 'react';
import {View} from 'react-native';
import {Swipeable} from 'react-native-gesture-handler';
import {Colors, Typography} from '../styles';
import {driverStyle} from "../scenes/driver/style";

const SwipeableRow = ({item, addItem, isAddItem, children, width}) => {
    const {commonStyles} = driverStyle();
    const handleSwipeOpen = (direction) => {
        addItem(item.id);
    };

    const renderLeftActions = (progress, dragX) => {
        return (
            <View style={{
                ...commonStyles.swipeItem,
                backgroundColor: isAddItem(item.id) ? Colors.grayBg : Colors.activeSwipe,
            }}/>
        );
    };

    const renderRightActions = (progress, dragX) => {
        return (
            <View style={{
                ...commonStyles.swipeItem,
                backgroundColor: isAddItem(item.id) ? Colors.grayBg : Colors.activeSwipe,
            }}/>
        );
    };

    return (
        <Swipeable
            key={'key_' + item.id}
            onSwipeableOpen={handleSwipeOpen}
            renderLeftActions={renderLeftActions}
            renderRightActions={renderRightActions}
        >
            <View style={{width, backgroundColor: Colors.white}}>
                {children}
            </View>
        </Swipeable>
    );
};

export default React.memo(SwipeableRow);