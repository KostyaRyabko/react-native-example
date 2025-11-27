import * as Location from 'expo-location';

export const getLocationPermission = async () => {
  let { status } = await Location.requestPermissionsAsync();
  if (status !== 'granted') {
    return false;
  }

  let location = await Location.getCurrentPositionAsync({});
  return location;
};

export const getProviderStatusAsync = async () => {
  let { locationServicesEnabled } = await Location.getProviderStatusAsync();
  return locationServicesEnabled;
};
