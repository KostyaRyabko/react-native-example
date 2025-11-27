import React, {Fragment, useEffect, useRef, useState} from 'react';
import {connect} from 'react-redux';
import * as Linking from 'expo-linking';
import PropTypes from 'prop-types';
import {SafeAreaView, Text, TouchableOpacity, View,} from 'react-native';
import MapView, {Polyline, Marker} from 'react-native-maps';
import {Entypo} from '@expo/vector-icons';

import LocalizationContext from '../../context/LocalizationContext';
import {getLocationPermission} from '../../services/permisions/location';
import {geocodeAddress} from '../../services/google/geocode';

import {useStyle} from './style';
import {Colors, useCommonStyle} from '../../styles';

import {setLoadingVisible} from '../../actions/common';

import KeyboardAvoidingComponent from '../../components/KeyboardAvoidingComponent';
import Button from '../../components/Button';
import {ScrollView} from 'react-native-gesture-handler';


const mapStateToProps = (state) => {
    return {
        loadingVisible: state.common.loadingVisible,
        base: state.driver.base,
    };
};

const mapDispatchToProps = (dispatch) => {
    return {
        _setLoadingVisible: (value) => dispatch(setLoadingVisible(value)),
    };
};

const DeliveryRouteScreen = ({
                                 navigation,
                                 route,
                                 loadingVisible,
                                 _setLoadingVisible,
                                 base,
                             }) => {
    const {common} = useCommonStyle();
    const {styles} = useStyle();
    const {t} = React.useContext(LocalizationContext);
    const isMountedRef = useRef(null);
    const [waypoints, setWaypoints] = useState([]);
    const [markers, setMarkers] = useState([]);
    const [origin, setOrigin] = useState(null);

    useEffect(() => {
        isMountedRef.current = true;
        if (isMountedRef.current) {
            if (
                base.lat &&
                base.lng &&
                !isNaN(parseFloat(base.lat)) &&
                !isNaN(parseFloat(base.lng))
            ) {
                setOrigin({
                    latitude: parseFloat(base.lat),
                    longitude: parseFloat(base.lng),
                });
            } else {
                getLocationPermission().then((result) => {
                    if (result === false) {
                        alert('Origin location error');
                    } else {
                        setOrigin({
                            latitude: result.coords.latitude,
                            longitude: result.coords.longitude,
                        });
                    }
                });
            }
        }
        return () => {
            isMountedRef.current = false;
        };
    }, [base]);

    useEffect(() => {
        isMountedRef.current = true;
        if (isMountedRef.current) {
            _setLoadingVisible(true);
            if (route.params && route.params.waypoints) {
                geocodeWaypoints(route.params.waypoints).then((result) => {
                    setMarkers(result.markers);
                    setWaypoints(result.waypoints);
                    _setLoadingVisible(false);
                });
            }
        }
        return () => {
            isMountedRef.current = false;
        };
    }, [route]);

    const geocodeWaypoints = async (_waypoints) => {
        let _data = {
            markers: [],
            waypoints: [],
        };
        for (const waypoint of _waypoints) {
            let address = `${waypoint.city}, ${waypoint.address}, ${waypoint.zip}`;
            let geocoded = await geocodeAddress({address});
            if (geocoded.status === 'OK') {
                try {
                    let _item = geocoded.results[0].geometry.location;
                    _data.waypoints.push({
                        latitude: _item.lat,
                        longitude: _item.lng,
                    });
                    _data.markers.push({
                        label: `${waypoint.city}, ${waypoint.address}`,
                        location: {
                            latitude: _item.lat,
                            longitude: _item.lng,
                        },
                    });
                } catch (error) {
                }
            }
        }
        return _data;
    };

    const openMap = () => {
        let _waypoints = waypoints.map(
            (waypoint) => `${waypoint.latitude},${waypoint.longitude}`,
        );
        const waypointsString = _waypoints.join('|');
        const mapLink = `https://www.google.com/maps/dir/?api=1&origin=${origin.latitude},${origin.longitude}&destination=${origin.latitude},${origin.longitude}&travelmode=driving&waypoints=${waypointsString}`;
        Linking.openURL(encodeURI(mapLink));
    };

    const renderMarkers = () => {
        return markers.map((marker, index) => {
            return (
                <Marker
                    key={`marker-${index}`}
                    coordinate={marker.location}
                    title={marker.label}
                    description=''
                />
            );
        });
    };

    const getPolylineCoordinates = () => {
        return [
            {
                latitude: origin.latitude,
                longitude: origin.longitude,
            },
            ...waypoints,
            {
                latitude: origin.latitude,
                longitude: origin.longitude,
            },
        ];
    };

    return (
        <KeyboardAvoidingComponent>
            <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
                 <SafeAreaView style={styles.container}>
                <View style={common.header}>
                    <TouchableOpacity
                        style={common.headerBtn}
                        onPress={() => {
                            navigation.navigate('DriverScreen');
                        }}
                    >
                        <Entypo name='chevron-thin-left' size={34} color={Colors.primary}/>
                    </TouchableOpacity>
                    <Text style={styles.headerTitle}>{t('driver.route')}</Text>
                </View>

                {origin !== null && (
                    <Fragment>
                        <MapView
                            style={styles.map}
                            initialRegion={{
                                latitude: origin.latitude,
                                longitude: origin.longitude,
                                latitudeDelta: 1.2,
                                longitudeDelta: 1.2,
                            }}
                        >
                            <Polyline
                                lineDashPattern={[0]}
                                coordinates={getPolylineCoordinates()}
                                strokeWidth={3}
                                strokeColor={Colors.primary}
                            />

                            <Marker
                                coordinate={origin}
                                title={t('driver.base')}
                                description=''
                            />
                            {renderMarkers()}
                        </MapView>

                        <View style={styles.openMapBtnWrapper}>
                            <Button
                                small
                                style={styles.openMapBtn}
                                text={t('driver.open_map')}
                                onPress={() => {
                                    openMap();
                                }}
                            />
                        </View>
                    </Fragment>
                )}
            </SafeAreaView>
            </ScrollView>
           
        </KeyboardAvoidingComponent>
    );
};

DeliveryRouteScreen.propTypes = {
    navigation: PropTypes.object.isRequired,
    route: PropTypes.object.isRequired,
    _setLoadingVisible: PropTypes.func,
    loadingVisible: PropTypes.bool,
    base: PropTypes.object,
};

export default connect(
    mapStateToProps,
    mapDispatchToProps,
)(DeliveryRouteScreen);
