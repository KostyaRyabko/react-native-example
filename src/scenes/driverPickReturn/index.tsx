import React, {useEffect, useRef, useState} from 'react';
import {connect} from 'react-redux';
import PropTypes from 'prop-types';
import {
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  ScrollView,
  SafeAreaView,
  TouchableWithoutFeedback,
  Modal,
  Platform,
  Image, useWindowDimensions
} from 'react-native';
import GestureRecognizer from 'react-native-swipe-gestures';

import LocalizationContext from '../../context/LocalizationContext';
import {Entypo, FontAwesome} from '@expo/vector-icons';

import {deliveryStyle} from './style';
import {Colors} from '../../styles';

import {setLoadingVisible} from '../../actions/common';
import {driverPick, driverPickReturn} from '../../actions/driver';
import {getSellerContacts} from '../../actions/seller';

import KeyboardAvoidingComponent from '../../components/KeyboardAvoidingComponent';
import Button from '../../components/Button';
import TextField from '../../components/TextField';
import SelectField from "../../components/SelectField";
import {modalStyle} from "../driverPick/style";

const mapStateToProps = (state) => {
  return {
    loadingVisible: state.common.loadingVisible,
  };
};

const mapDispatchToProps = (dispatch) => {
  return {
    _setLoadingVisible: (value) => dispatch(setLoadingVisible(value)),
    _driverPickReturn: (value) => dispatch(driverPickReturn(value)),
  };
};

const DriverPickReturnScreen = ({
                                 navigation,
                                 route,
                                  _driverPickReturn,
                                 loadingVisible,
                                 _setLoadingVisible,
                               }) => {
  const {styles, textInputStyles, selectStyles} = deliveryStyle();
  const {modalStyles} = modalStyle();
  const {width, height} = useWindowDimensions();
  const {t} = React.useContext(LocalizationContext);
  const isMountedRef = useRef(null);
  const [photo, setPhoto] = useState([]);
  const [open, setOpen] = useState(false);
  const [comment, setComment] = useState('');
  const [showPhoto, setShowPhoto] = useState(false);
  const [currentPhoto, setCurrentPhoto] = useState('');
  const [order, setOrder] = useState({
    id: null,
    date: null,
    object: {
      code: null,
      name: null,
    },
    items: {
      loan: [],
      material: [],
      tool: [],
    },
    note: null,
    status: null,
    positions: null,
    city: null,
    zip: null,
    address: null,
    contact_name: null,
    contact_email: null,
    contact_phone: null,
  });

  useEffect(() => {
    isMountedRef.current = true;
    if (isMountedRef.current) {
      if (route.params && route.params.order) {
        setOrder(route.params.order);
      }
    }
    return () => {
      isMountedRef.current = false;
    };
  }, [route]);

  const confirmPick = async () => {
    _setLoadingVisible(true);
    const formData = new FormData();
    formData.append('id', order.id);

    if (comment !== '') {
      formData.append('comment', comment);
    }
    if (photo && photo.length > 0) {
      photo.forEach((item) => {
        let _value = 'data:image/png;base64,' + item.toString();
        formData.append('photo[]', _value);
      });
    }
    _setLoadingVisible(false);
    _driverPickReturn(formData);
  };

  const onSavePhoto = (item) => setPhoto([...photo, item]);

  const onDeletePhoto = (index) => {
    let _photo = photo;
    _photo.splice(index, 1);
    setPhoto([..._photo]);
  };

  return (
      <KeyboardAvoidingComponent>
        <SafeAreaView style={styles.container}>
          <View style={styles.headerNav}>
            <TouchableOpacity
                style={styles.headerBtn}
                onPress={() => {
                  navigation.goBack();
                }}
            >
              <FontAwesome name='arrow-left' size={34} color={Colors.darkGray}/>
            </TouchableOpacity>
          </View>
          <ScrollView bounces={false}>
            <View style={styles.containerInner}>
              {order && (
                  <View>
                    <View style={styles.headerBar}>
                      <View style={styles.headerRow}>
                        <Text style={styles.headerTitle}>
                          {t('orders.title')} #{order.fake_id || order.id}
                        </Text>
                        <Text style={styles.date}>{order.date}</Text>
                      </View>
                      <View style={styles.headerRow}>
                        <View>
                          <Text style={styles.objectTitle}>
                            {order.object.code} {order.object.name}
                          </Text>
                          <Text style={styles.objectTitle}>{order.address}</Text>
                        </View>
                      </View>
                    </View>

                    <View style={styles.rowPhoto}>
                      <Text>{t('driver.photo')}</Text>
                      <View style={{flexDirection: 'row', alignItems: 'center'}}>
                        <TouchableWithoutFeedback onPress={() => {
                          navigation.navigate('PhotoDeliveryScreen', {
                            onSavePhoto
                          });
                        }}>
                          <FontAwesome
                              name='camera'
                              size={24}
                              color={Colors.darkGray}
                              style={{marginRight: 10}}
                          />
                        </TouchableWithoutFeedback>
                      </View>
                    </View>

                    {photo !== null && photo.length > 0 && (
                        <View style={styles.gridPhoto}>
                          {photo.map((item, index) => <View>
                            <View key={index} style={styles.previewPhoto}>
                              <TouchableWithoutFeedback onPress={() => {
                                setCurrentPhoto(item);
                                setShowPhoto(true);
                              }}>
                                <Image
                                    source={{ uri: `data:image/png;base64,${item}`}}
                                    style={styles.previewPhoto}
                                />
                              </TouchableWithoutFeedback>
                              <View style={styles.deletePhoto}>
                                <TouchableWithoutFeedback
                                    onPress={() => onDeletePhoto(index)}>
                                  <Entypo name="cross" size={34} color={Colors.red}/>
                                </TouchableWithoutFeedback>
                              </View>
                            </View>
                          </View>)}
                        </View>
                    )}

                    {photo !== null && photo.length > 0 && (
                        <GestureRecognizer onSwipeDown={() => setShowPhoto(false)}>
                          <Modal visible={showPhoto}>
                            <View style={styles.modalShowPhoto}>
                              <Image
                                  source={{ uri: `data:image/png;base64,${currentPhoto}`}}
                                  style={styles.fullShowPhoto}
                              />
                            </View>
                          </Modal>
                        </GestureRecognizer>
                    )}

                    <TextField
                        style={textInputStyles}
                        width={Platform.OS === 'ios' && width > height ? width - 140 : width - 40}
                        multiline={true}
                        value={comment}
                        placeholder={t('driver.enter_comment')}
                        onChange={(value) => {
                          setComment(value);
                        }}
                    />
                  </View>
              )}

              <Button
                  small
                  style={styles.button}
                  disabled={
                      loadingVisible ||
                      !order ||
                      order.id === null
                  }
                  text={t('driver_pick.confirm_pick_up')}
                  onPress={() => {
                    confirmPick();
                  }}
              />
            </View>
          </ScrollView>
        </SafeAreaView>
      </KeyboardAvoidingComponent>
  );
};

DriverPickReturnScreen.propTypes = {
  navigation: PropTypes.object.isRequired,
  route: PropTypes.object.isRequired,
  _setLoadingVisible: PropTypes.func,
  _driverPickReturn: PropTypes.func,
  _getSellerContacts: PropTypes.func,
  loadingVisible: PropTypes.bool,
  contacts: PropTypes.array,
};

export default connect(
    mapStateToProps,
    mapDispatchToProps,
)(DriverPickReturnScreen);
