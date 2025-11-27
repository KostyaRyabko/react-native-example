import React, {useEffect, useState} from "react";
import {Modal, Text, TouchableOpacity, useWindowDimensions, View} from "react-native";
import {modalStyle} from "./style";
import {orderStyle} from "../style";
import {AntDesign} from '@expo/vector-icons';
import AutocompleteInput from "../../../components/AutocompleteInputShelfs";
import CheckboxField from "../../../components/CheckboxFieldNew";
import {Host} from 'react-native-portalize';
import {ScrollView} from "react-native-gesture-handler";


const ShelfsModal = ({open, t, setOpen, shelfs, countPackages}) => {
    const {styles} = orderStyle();
    const {modalStyles} = modalStyle();
    const {width, height} = useWindowDimensions();
    const [formattedShelfs, setFormattedShelfs] = useState([]);
    const [selectedShelfs, setSelectedShelfs] = useState([]);
    const [selectAll, setSelectAll] = useState(false);

    useEffect(() => {
        if (shelfs) {
            let tmpShelfs = [];
            shelfs.forEach((item) => {
                tmpShelfs = [...tmpShelfs, {
                    value: item.i,
                    label: item.l,
                }]
            });
            setFormattedShelfs(tmpShelfs);
        }
    }, [shelfs]);

    useEffect(() => {
        if (countPackages)
            setSelectedShelfs(Array(parseInt(countPackages)).fill({id: "custom", label: "Klädlager"}));
    }, [countPackages]);

    const handleSelectShelf = (index, item) => {
        let newSelectedShelfs = [...selectedShelfs];
        if (selectAll) {
            newSelectedShelfs = newSelectedShelfs.map(() => item);
        } else {
            newSelectedShelfs[index] = item;
        }
        setSelectedShelfs(newSelectedShelfs);
    };


    const handleSelectAllChange = () => {
        const newSelectAll = !selectAll;
        setSelectAll(newSelectAll);

        if (newSelectAll) {
            if (formattedShelfs.length > 0) {
                const defaultValue = selectedShelfs[0];

                const newSelectedShelfs = Array(parseInt(countPackages)).fill(defaultValue);

                setSelectedShelfs(newSelectedShelfs);
            }
        }
    };

    const isDisabled = selectedShelfs.some(element => element === null);

    return (
        <Modal visible={open} transparent>
            <Host>
                <View style={modalStyles.modalWrapper}>
                    <View style={{...modalStyles.modalContent, maxHeight: '80%'}}>
                        <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>
                            <Text style={modalStyles.headerTitle}>
                                {t('clothes.setShelves')}
                            </Text>
                            <TouchableOpacity onPress={() => setOpen(false)}>
                                <AntDesign name="close" size={24} color="#4A6671"/>
                            </TouchableOpacity>
                        </View>

                        <ScrollView>
                            {Array.from({length: parseInt(countPackages)}, (_, index) => (
                                <>
                                    <View style={{marginTop: 10, zIndex: 1}}>
                                        <Text
                                            style={modalStyles.subTitleModal}>{`${t('clothes.package')} #${index + 1} ${t('clothes.shelf')}:`}</Text>
                                        <AutocompleteInput
                                            key={index}
                                            items={formattedShelfs}
                                            width={width - 90}
                                            placeholder={t('clothes.selectShelf')}
                                            onItemSelect={(item) => handleSelectShelf(index, item)}
                                            initValue={selectedShelfs[index]?.label}
                                            value={selectedShelfs[index]?.label}
                                            onChange={(i) => {
                                            }}
                                        />
                                    </View>
                                    {(parseInt(countPackages) > 1 && index === 0) && (
                                        <CheckboxField
                                            style={styles.checkbox}
                                            wrapperStyle={[styles.checkboxWrapper, {height: 20, marginBottom: 10}]}
                                            labelStyle={{fontSize: 16}}
                                            value={selectAll}
                                            onChange={handleSelectAllChange}
                                            label={t('clothes.allPackagesOnTheSameShelf')}
                                        />
                                    )}
                                </>
                            ))}
                        </ScrollView>

                        <View style={{...modalStyles.buttonsWrapper, flexDirection: 'column'}}>
                            <TouchableOpacity
                                style={[
                                    isDisabled ? styles.buttonDisabled : styles.button,
                                    {width: '100%'},
                                ]}
                                disabled={isDisabled}
                                onPress={() => {
                                    setOpen([...selectedShelfs])
                                }}
                            >
                                <View
                                    style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'center'}}>
                                    <Text style={[isDisabled ? styles.buttonDisabledTitle : styles.buttonTitle]}>
                                        {t('clothes.setShelves')}
                                    </Text>
                                </View>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[
                                    styles.buttonSecondary,
                                    {marginTop: 12, width: '100%'},
                                ]}
                                onPress={() => setOpen()}
                            >
                                <View
                                    style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'center'}}>
                                    <Text style={[styles.buttonTitle]}>
                                        {t('common.close')}
                                    </Text>
                                </View>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </Host>
        </Modal>
    );
}

export default React.memo(ShelfsModal);