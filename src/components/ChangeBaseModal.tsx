import React, { useState, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import {
  StyleSheet,
  Dimensions,
  View,
  Text,
  Modal,
  TouchableWithoutFeedback,
  TouchableOpacity,
  ActivityIndicator,
  FlatList,
  ScrollView, useWindowDimensions,
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { Colors, Typography } from '../styles';

import LocalizationContext from '../context/LocalizationContext';
import KeyboardAvoidingComponent from './KeyboardAvoidingComponent';
import Button from './Button';
import TextField from './TextField';

import { autocomplete, getPlaceDetail } from '../services/google/place';

const useStyle = (width, height) => {
  const styles = StyleSheet.create({
    modalWrapper: {
      height,
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'rgba(0, 0, 0, .64)',
    },
    modalContent: {
      backgroundColor: Colors.white,
      width: width - 50,
      borderRadius: 5,
      padding: 20,
    },
    title: {
      ...Typography.interRegular,
      fontSize: 20,
      textAlign: 'center',
      color: Colors.black,
      fontWeight: '700',
    },
    contentInner: {
      marginTop: 20,
      zIndex: 10,
      position: 'relative',
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 20,
    },
    col: {
      flexDirection: 'column',
      marginBottom: 10,
    },
    button: {
      width: (width - 100) / 2,
      marginBottom: 0,
      zIndex: 10,
      borderRadius: 5,
    },
    closeButton: {
      // backgroundColor: Colors.white,
      // borderWidth: 1,
      // borderColor: Colors.primaryAccent,
    },
    loadingWrapper: {
      flex: 1,
      justifyContent: 'center',
      alignItems: 'center',
      position: 'absolute',
      top: 0,
      bottom: 0,
      left: 0,
      right: 0,
      backgroundColor: Colors.bgOpacity,
      zIndex: 9999,
      borderRadius: 12,
    },
    coordinateWrapper: {
      marginBottom: 10,
      paddingVertical: 7,
    },
    coordinateText: {
      ...Typography.interRegular,
      fontSize: 14,
      color: Colors.black,
    },
    noResult: {
      ...Typography.interRegular,
      fontSize: 15,
      lineHeight: 22,
      color: Colors.text,
    },
    searchResultItem: {
      paddingVertical: 7,
      borderBottomWidth: 1,
      borderColor: Colors.grayBg,
      flexDirection: 'row',
      alignItems: 'center',
      width: width - 90,
    },
    searchResultItemIcon: {
      marginRight: 15,
    },
    searchResultItemText: {
      ...Typography.interRegular,
      fontSize: 13,
      lineHeight: 21,
      color: Colors.black,
      width: width - 90,
      flexWrap: 'wrap',
    },
    searchDropbox: {
      position: 'absolute',
      top: 50,
      minHeight: 50,
      maxHeight: 160,
      width: width - 90,
      zIndex: 9999,
      backgroundColor: Colors.white,
      borderRadius: 12,
      shadowColor: Colors.black,
      shadowOffset: {
        width: 0,
        height: 0,
      },
      shadowOpacity: 0.1,
      shadowRadius: 8,
      padding: 10,
      elevation: 10,
    },
    input: {
      borderRadius: 4,
      borderColor: Colors.black,
    },
    inputLabel: {
      fontSize: 14,
      marginBottom: 5,
      color: Colors.gray,
    },
  });

  return { styles };
};

const ChangeBaseModal = ({
  visible,
  onCloseModal,
  data,
  onSave,
  loading,
}: {
  visible: any;
  onCloseModal: any;
  data: any;
  onSave: any;
  loading: any;
}) => {
  const initialData = {
    point: {
      latitude: null,
      longitude: null,
      address: null,
      zip: null,
      city: null,
    },
  };
  const { width, height } = useWindowDimensions();
  const { styles } = useStyle(width, height);
  const { t } = React.useContext(LocalizationContext);
  const isMountedRef = useRef(null);
  const [loadingVisible, setLoadingVisible] = useState(false);
  const [address, setAddress] = useState('');
  const [searchList, setSearchList] = useState([]);
  const [point, setPoint] = useState(initialData.point);

  useEffect(() => {
    isMountedRef.current = true;
    if (isMountedRef.current) {
      if (data.addressComponents && Array.isArray(data.addressComponents)) {
        setCurrentPointDataByAddress(data.addressComponents, data._point);
      }
    }
    return () => {
      isMountedRef.current = false;
    };
  }, [data, visible]);

  const setCurrentPointDataByAddress = (addressComponents, _point = null) => {
    if (isMountedRef.current) {
      let address = '';
      let street = '';
      let street_number = '';
      let zip = '';
      let city = '';

      addressComponents.forEach((item) => {
        if (item.types.includes('route')) {
          street = item.long_name;
        }

        if (item.types.includes('street_number')) {
          street_number = item.long_name;
        }

        if (item.types.includes('postal_code')) {
          zip = item.long_name;
        }

        if (
          (item.types.includes('political') &&
            item.types.includes('locality')) ||
          item.types.includes('postal_town') ||
          item.types.includes('sublocality')
        ) {
          city = item.long_name;
        }

        if (
          item.types.includes('point_of_interest') ||
          item.types.includes('transit_station')
        ) {
          street = item.long_name;
        }
      });

      if (street) {
        address = street_number ? `${street} ${street_number}` : `${street}`;
      }

      setPoint({
        address,
        zip,
        city,
        latitude: _point ? _point.latitude : point.latitude,
        longitude: _point ? _point.longitude : point.longitude,
      });

      setAddress(`${city} ${`${address}`}`);
    }
  };

  const _onSave = () => {
    const formData = new FormData();
    formData.append('lat', point.latitude);
    formData.append('lng', point.longitude);
    onSave(formData);
  };

  const onSearchChange = (_search) => {
    setAddress(_search);
    if (_search.length === 0) {
      setSearchList([]);
      setPoint(initialData.point);
    } else {
      autocomplete({
        search: _search,
      }).then((result) => {
        if (isMountedRef.current) {
          setSearchList(result.predictions);
        }
      });
    }
  };

  const onSearchResultSelect = (place_id) => {
    if (isMountedRef.current) {
      setLoadingVisible(true);
      getPlaceDetail({
        place_id,
      }).then((result) => {
        setAddress(result.result.formatted_address);
        let _point = {
          latitude: result.result.geometry.location.lat,
          longitude: result.result.geometry.location.lng,
        };
        setCurrentPointDataByAddress(result.result.address_components, _point);
        setSearchList([]);
        setLoadingVisible(false);
      });
    }
  };

  return (
    <Modal visible={visible} transparent>
      <KeyboardAvoidingComponent>
        <ScrollView bounces={false}>
          <View style={styles.modalWrapper}>
            <View style={styles.modalContent}>
              {loading && (
                <View style={styles.loadingWrapper}>
                  <ActivityIndicator size='large' color={Colors.darkBlue} />
                </View>
              )}
              <View>
                <Text style={styles.title}>{t('change_base.change_base')}</Text>
              </View>

              <TouchableWithoutFeedback>
                <View>
                  <View style={styles.contentInner}>
                    <View style={styles.col}>
                      <View>
                        <Text style={styles.inputLabel}>
                          {t('change_base.address')}
                        </Text>
                        <TextField
                          width={width - 90}
                          value={address}
                          style={styles.input}
                          // label={t('change_base.address')}
                          onChange={onSearchChange}
                          icon={() => (
                            <FontAwesome
                              name='map-marker'
                              size={20}
                              color={Colors.primaryAccent}
                            />
                          )}
                        />
                      </View>

                      {point.latitude !== null && (
                        <View style={styles.coordinateWrapper}>
                          <Text style={styles.coordinateText}>
                            {t('change_base.lat')}: {point.latitude}
                          </Text>
                          <Text style={styles.coordinateText}>
                            {t('change_base.lng')}: {point.longitude}
                          </Text>
                        </View>
                      )}

                      {point.latitude === null && (
                        <View style={styles.coordinateWrapper}>
                          <Text style={styles.noResult}>
                            {t('change_base.no_coordinates')}
                          </Text>
                        </View>
                      )}
                    </View>
                    <View style={styles.row}>
                      <Button
                        small
                        outline
                        disabled={loadingVisible}
                        style={{ ...styles.button, ...styles.closeButton }}
                        text={t('common.close')}
                        onPress={() => {
                          onCloseModal();
                        }}
                      />

                      <Button
                        small
                        disabled={
                          point.latitude == null ||
                          point.longitude == null ||
                          loadingVisible
                        }
                        style={styles.button}
                        text={t('common.save')}
                        onPress={() => {
                          _onSave();
                        }}
                      />
                    </View>

                    {searchList.length > 0 && address.length > 0 && (
                      <View style={styles.searchDropbox}>
                        <FlatList
                          bounces={false}
                          data={searchList}
                          keyExtractor={(item) => item.place_id.toString()}
                          renderItem={({ item }) => {
                            return (
                              <TouchableOpacity
                                key={item.place_id}
                                style={styles.searchResultItem}
                                onPress={() => {
                                  onSearchResultSelect(item.place_id);
                                }}
                              >
                                <View style={styles.searchResultItemIcon}>
                                  <FontAwesome
                                    name='map-marker'
                                    size={20}
                                    color={Colors.placeholderText}
                                  />
                                </View>
                                <Text style={styles.searchResultItemText}>
                                  {item.description}
                                </Text>
                              </TouchableOpacity>
                            );
                          }}
                        />
                      </View>
                    )}
                  </View>
                </View>
              </TouchableWithoutFeedback>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingComponent>
    </Modal>
  );
};

ChangeBaseModal.propTypes = {
  visible: PropTypes.bool,
  loading: PropTypes.bool,
  onCloseModal: PropTypes.func,
  data: PropTypes.any,
  onSave: PropTypes.any,
};

ChangeBaseModal.defaultProps = {
  visible: false,
  loading: false,
  onCloseModal: () => {},
  onSave: () => {},
};

export default ChangeBaseModal;
