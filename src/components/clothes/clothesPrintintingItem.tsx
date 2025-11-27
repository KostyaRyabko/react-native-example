import React, {memo} from 'react';
import {View, Text, TouchableOpacity, Image, TouchableWithoutFeedback} from 'react-native';

import LocalizationContext from "../../context/LocalizationContext";
import {useClothesCommonStyle} from "../../styles/clothesCommon";
import {totalInReceivers} from "../../utils";

interface Props {
    item: object;
    order: object;
    key: string;
    openItems: any;
    handleCheckboxChange: (value) => any;
    setModalReceivers: (value) => any;
    setModalPreview: (value) => any;
    toggleItem: (value) => any;
}

const ClothesPrintingItem = ({
    key,
    item,
    order,
    handleCheckboxChange,
    setModalReceivers,
    setModalPreview,
    openItems,
    toggleItem
}: Props): JSX.Element => {
    const {styles} = useClothesCommonStyle();
    const {t} = React.useContext(LocalizationContext);

    const parseTransfers = (stringObject) => {
        try {
            const parsedObject = JSON.parse(stringObject);
            if (Object.keys(parsedObject).length === 0) {
                return [];
            } else {
                return Object.values(parsedObject);
            }
        } catch (error) {
            return []
        }
    }

    const getNote = (id) => JSON.parse(order?.metaList?.orderItemsNotes)?.find((item) => item.id.toString() === id.toString());

    return <View key={key} style={styles.item}>
        <View
            style={styles.rowSpaceBetween}>
            <View style={{flexDirection: 'row', maxWidth: '80%'}}>
                <Image
                    source={require('../../assets/images/clothes/t-shirt.png')}
                    style={{
                       ...styles.iconHugeSize,
                        marginRight: 6
                    }}
                />
                <Text style={styles.title}>{item.name}</Text>
            </View>
            <TouchableWithoutFeedback
                onPress={() => toggleItem(item.reservation_id)}>
                <Image
                    style={{
                        ...styles.iconAction,
                        transform: [{rotate: openItems[item.reservation_id] ? '180deg' : '0deg'}]
                    }}
                    source={require('../../assets/images/clothes/arrowDown.png')}
                />
            </TouchableWithoutFeedback>
        </View>
        <Text
            style={{
                ...styles.noteText,
                marginTop: 12,
                marginBottom: 8,
                marginLeft: 30
            }}
        >
            {`${t('clothes.quantity')}: ${order?.clothAggregated[item.id].cloth.amount || '0'}`}
        </Text>
        {item.isChecked ? (
            <View
                style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    marginLeft: 30
                }}>
                <Text
                    style={styles.successText}>{t('clothes.printed')}</Text>
                <Image
                    source={require('../../assets/images/clothes/done.png')}
                    style={styles.iconHugeSize}
                />
            </View>
        ) : (
            <View
                style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    marginLeft: 30
                }}>
                <Text
                    style={styles.warningText}>{t('clothes.notPrintedYet')}</Text>
                <Image
                    source={require('../../assets/images/clothes/warning.png')}
                    style={styles.iconHugeSize}
                />
            </View>
        )}

        {order?.metaList?.orderItemsNotes?.length > 0 && getNote(item.id)?.note && (
            <>
                <Text style={{
                    ...styles.subTitleNote,
                    paddingTop: 12,
                    paddingBottom: 8
                }}>{t('seller.note')}</Text>
                <View style={styles.noteWrapper}>
                    <Text
                        style={styles.noteText}>{getNote(item.id)?.note || ''}</Text>
                </View>
            </>
        )}

        {openItems[item.reservation_id] && (
            <View>
                <View
                    style={{
                        ...styles.rowSpaceBetween,
                        paddingTop: 16,
                    }}>
                    <View
                        style={{
                            flexDirection: 'row',
                            alignItems: 'center'
                        }}>
                        <Image
                            style={styles.iconAction}
                            source={require('../../assets/images/clothes/transfers.png')}
                        />
                        <Text
                            style={styles.noteText}>{`${t('clothes.connectedTransfers')}`}</Text>
                    </View>
                    <TouchableOpacity onPress={() => {
                        setModalPreview({
                            open: true,
                            modalCompany: order.customer.name,
                            modalName: item.name,
                            images: item.placements,
                        })
                    }}>
                        <View style={styles.buttonPreview}>
                            <Image
                                source={require('../../assets/images/clothes/preview.png')}
                                style={styles.iconLittleSize}/>
                            <Text
                                style={styles.buttonPreviewText}>{t('clothes.preview')}</Text>
                        </View>
                    </TouchableOpacity>
                </View>

                {parseTransfers(item?.meta?.itemAssignedTransfers).length > 0 && parseTransfers(item.meta.itemAssignedTransfers).map((transferItem, index) => (
                    <View
                        key={index}
                        style={styles.transferItem}>
                        <Text
                            style={styles.title}>{transferItem.name}</Text>
                        <Text
                            style={{
                                ...styles.noteText,
                                marginTop: 8
                            }}
                        >
                            {`${t('clothes.position')}: ${transferItem?.position || ''}`}
                        </Text>
                    </View>
                ))}

                <TouchableOpacity onPress={() => {
                    setModalReceivers({
                        open: true,
                        modalCompany: item.name,
                        modalName: item.name,
                        receivers: order?.clothAggregated[item.id].receivers,
                        type: 'list',
                    });
                }}
                >
                    <View
                        style={{
                            ...styles.buttonPreviewMini,
                            marginVertical: 16
                        }}>
                        <Image
                            source={require('../../assets/images/clothes/people.png')}
                            style={styles.iconLittleSize}/>
                        <Text
                            style={styles.buttonPreviewText}>{`${t('clothes.receivers')}: ${totalInReceivers(order?.clothAggregated[item.id].receivers)}`}</Text>
                    </View>
                </TouchableOpacity>

                {!item.isChecked ? (
                    <TouchableOpacity
                        style={[
                            styles.button,
                            {marginTop: 12},
                        ]}
                        onPress={() => handleCheckboxChange(item.id)}
                    >
                        <Text style={[styles.buttonTitle]}>
                            {t('clothes.printed')}
                        </Text>
                    </TouchableOpacity>
                ) : (
                    <TouchableOpacity
                        style={[
                            styles.buttonSecondary,
                            {marginTop: 12},
                        ]}
                        onPress={() => handleCheckboxChange(item.id)}
                    >
                        <View
                            style={styles.rowSpaceBetween}>
                            <Image
                                source={require('../../assets/images/clothes/undoIcon.png')}
                                style={{
                                    ...styles.iconHugeSize,
                                    marginRight: 10
                                }}/>
                            <Text style={[styles.buttonTitle]}>
                                {t('clothes.undoPrinting')}
                            </Text>
                        </View>
                    </TouchableOpacity>
                )}
            </View>
        )}
    </View>
};

export default memo(ClothesPrintingItem);
