import AsyncStorage from '@react-native-async-storage/async-storage';

const storeData = async (key, value) => {
  try {
    await AsyncStorage.setItem(`@${key}`, value.toString());
  } catch (e) {
    console.log(e, 'error while saving');
    // saving error
  }
};

const getData = async (key) => {
  try {
    const value = await AsyncStorage.getItem(`@${key}`);
    return value;
  } catch (e) {
    console.log(e, 'error while gettingdata');
    // error reading value
  }
  return null;
};

const removeData = async (key) => {
  try {
    await AsyncStorage.removeItem(`@${key}`);
  } catch (e) {
    // saving error
  }
};

export { storeData, getData, removeData };
