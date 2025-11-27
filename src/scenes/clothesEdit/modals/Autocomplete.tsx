import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity, Switch, FlatList, StyleSheet } from 'react-native';

const AutoCompleteComponent = ({ data }) => {
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedShelf, setSelectedShelf] = useState('');
    const [applyToAll, setApplyToAll] = useState(false);
    const [packages, setPackages] = useState([]);

    useEffect(() => {
        setPackages(Array(data.numberOfPackages).fill(''));
    }, [data.numberOfPackages]);

    const handleSelectShelf = (value, index) => {
        if (applyToAll) {
            const updatedPackages = packages.map(() => value);
            setPackages(updatedPackages);
        } else {
            const updatedPackages = [...packages];
            updatedPackages[index] = value;
            setPackages(updatedPackages);
        }
    };

    const renderShelfInput = (item, index) => {
        return (
            <View style={styles.shelfInputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Select Shelf"
                    value={item}
                    onChangeText={(value) => handleSelectShelf(value, index)}
                />
                {index === 0 && (
                    <View style={styles.allPackagesSwitch}>
                        <Switch
                            value={applyToAll}
                            onValueChange={() => setApplyToAll(!applyToAll)}
                        />
                        <Text>All packages on the same shelf</Text>
                    </View>
                )}
            </View>
        );
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Set shelves</Text>
            <FlatList
                data={packages}
                renderItem={({ item, index }) => renderShelfInput(item, index)}
                keyExtractor={(_, index) => String(index)}
                ListFooterComponent={() => (
                    <TextInput
                        style={styles.input}
                        placeholder="Other..."
                        value={searchTerm}
                        onChangeText={setSearchTerm}
                        onSubmitEditing={() => handleSelectShelf(searchTerm)}
                    />
                )}
            />
            <TouchableOpacity
                style={styles.button}
                onPress={() => console.log(packages)}
            >
                <Text>Set shelves</Text>
            </TouchableOpacity>
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: 10,
    },
    title: {
        fontSize: 18,
        fontWeight: 'bold',
    },
    input: {
        borderWidth: 1,
        borderColor: 'gray',
        padding: 10,
        marginVertical: 5,
    },
    shelfInputContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    allPackagesSwitch: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 10,
    },
    button: {
        backgroundColor: 'green',
        padding: 10,
        marginTop: 10,
    },
});

export default AutoCompleteComponent;
