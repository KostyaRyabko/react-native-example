import React from 'react';
import {Modal, View, FlatList, TouchableOpacity, Text, useWindowDimensions} from 'react-native';

const DropdownModal = ({ visible, items, onSelect, onClose }) => {
    const {width, height} = useWindowDimensions();
    return (
        <Modal
            visible={visible}
            transparent
            onRequestClose={onClose}
        >
            <View style={{ flex: 1, width: width, justifyContent: 'center', alignItems: 'center' }}>
                <View style={{ backgroundColor: 'white', padding: 20, borderRadius: 10, maxHeight: 300, borderWidth: 0.5, borderColor: '#D2DEEF' }}>
                    <FlatList
                        data={items}
                        keyExtractor={(item) => item.value}
                        renderItem={({ item }) => (
                            <TouchableOpacity style={{ padding: 10, borderBottomWidth: 0.5, borderColor: '#D2DEEF' }} onPress={() => onSelect(item)}>
                                <Text style={{ width: width - 150 }}>{item.label}</Text>
                            </TouchableOpacity>
                        )}
                    />
                </View>
            </View>
        </Modal>
    );
};

export default DropdownModal;
