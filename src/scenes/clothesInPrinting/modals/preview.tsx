import React, {useEffect, useState} from "react";
import {Modal, Text, TouchableOpacity, useWindowDimensions, View, Image} from "react-native";
import Carousel, {Pagination} from 'react-native-snap-carousel';
import {modalStyle} from "./style";
import {orderStyle} from "../style";
import {AntDesign} from '@expo/vector-icons';
import {API_URL} from '../../../constants';
import {getData} from "../../../services/localStorage";


const PreviewModal = ({open, modalName, t, setOpen, modalCompany, images}) => {
    const {styles} = orderStyle();
    const {modalStyles} = modalStyle();
    const [imageFormated, setImageFormated] = useState([]);
    const [namesTransfer, setNamesTransfer] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const {width} = useWindowDimensions();

    // @ts-ignore
    useEffect(() => {
        prepareUrl();
    }, [images]);

    const prepareUrl = async () => {
        const result = await getData('app_server');
        let server = 'prod';
        if (result !== null) {
            server = result;
        }
        const url = API_URL[server];
        const parts = url.split(".se/");
        const modifiedUrl = parts[0] + ".se/";
        if (images) {
            let _image = [];
            let _position = [];
            images.forEach((item) => {
                _image.push(item.url ? `${modifiedUrl}${item.url}` : '');
                _position.push(item.name);
            });
            setImageFormated(_image);
            setNamesTransfer(_position);
        }
    };

    const handleImageChange = (index) => setCurrentIndex(index);

    const ucFirst = (str) => {
        if (!str) return str;

        return str[0].toUpperCase() + str.slice(1);
    }

    const renderItem = ({item, index}) => {
        return (
            <View>
                <Image
                    source={{uri: item}}
                    style={{width: width - 100, height: 300, resizeMode: 'contain'}}
                />
            </View>
        );
    };

    return (
        <Modal visible={open} transparent>
            {/*<View style={modalStyles.modalWrapper}>*/}
            {/*    <View style={modalStyles.modalContent}>*/}
            {/*        <View style={{flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center'}}>*/}
            {/*            <Text style={modalStyles.headerTitle}>*/}
            {/*                {t('clothes.preview')}*/}
            {/*            </Text>*/}
            {/*            <TouchableOpacity onPress={setOpen}>*/}
            {/*                <AntDesign name="close" size={24} color="#4A6671"/>*/}
            {/*            </TouchableOpacity>*/}
            {/*        </View>*/}

            {/*        <Text*/}
            {/*            style={{*/}
            {/*                ...modalStyles.headerTitle,*/}
            {/*                fontSize: 14,*/}
            {/*                paddingVertical: 8*/}
            {/*            }}*/}
            {/*        >*/}
            {/*            {modalName}*/}
            {/*        </Text>*/}
            {/*        <Text*/}
            {/*            style={{*/}
            {/*                ...modalStyles.headerTitle,*/}
            {/*                fontSize: 14*/}
            {/*            }}*/}
            {/*        >*/}
            {/*            {modalCompany}*/}
            {/*        </Text>*/}

            {/*        <Carousel*/}
            {/*            data={imageFormated}*/}
            {/*            renderItem={renderItem}*/}
            {/*            sliderWidth={width - 100}*/}
            {/*            itemWidth={width - 60}*/}
            {/*            onSnapToItem={(index) => setCurrentIndex(index)}*/}
            {/*        />*/}

            {/*        <Text*/}
            {/*            style={{*/}
            {/*                ...modalStyles.headerTitle,*/}
            {/*                fontSize: 14,*/}
            {/*                textAlign: 'center'*/}
            {/*            }}*/}
            {/*        >*/}
            {/*            {ucFirst(namesTransfer[currentIndex])}*/}
            {/*        </Text>*/}

            {/*        <Pagination*/}
            {/*            dotsLength={imageFormated.length}*/}
            {/*            activeDotIndex={currentIndex}*/}
            {/*            containerStyle={{backgroundColor: 'transparent'}}*/}
            {/*            dotStyle={modalStyles.dotStyle}*/}
            {/*            dotColor="#B5C2D2"*/}
            {/*            inactiveDotColor="#D2DEEF"*/}
            {/*            inactiveDotStyle={modalStyles.inactiveDotStyle}*/}
            {/*            inactiveDotOpacity={0.4}*/}
            {/*            inactiveDotScale={1.0}*/}
            {/*        />*/}

            {/*        <View style={modalStyles.buttonsWrapper}>*/}
            {/*            <TouchableOpacity*/}
            {/*                style={[*/}
            {/*                    styles.buttonSecondary,*/}
            {/*                    {width: '100%'},*/}
            {/*                ]}*/}
            {/*                onPress={() => setOpen(false)}*/}
            {/*            >*/}
            {/*                <View*/}
            {/*                    style={{flexDirection: 'row', alignItems: 'center', justifyContent: 'center'}}>*/}
            {/*                    <Text style={[styles.buttonTitle]}>*/}
            {/*                        {t('common.close')}*/}
            {/*                    </Text>*/}
            {/*                </View>*/}
            {/*            </TouchableOpacity>*/}
            {/*        </View>*/}
            {/*    </View>*/}
            {/*</View>*/}
        </Modal>
    );
}

export default React.memo(PreviewModal);