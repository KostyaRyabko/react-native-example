import React, { useState, useRef, useEffect } from 'react';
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
  useWindowDimensions,
} from 'react-native';
import * as ExpoPixi from 'expo-pixi';
import * as FileSystem from 'expo-file-system';

import { Colors, Typography } from '../styles';

import LocalizationContext from '../context/LocalizationContext';
import Button from './Button';

const useStyle = () => {
  const { width } = useWindowDimensions();
  const styles = StyleSheet.create({
    modalWrapper: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'rgba(0, 0, 0, .64)',
    },
    modalContent: {
      backgroundColor: Colors.white,
      width: width - 50,
      borderRadius: 15,
      padding: 20,
    },
    title: {
      ...Typography.interRegular,
      fontSize: 20,
      textAlign: 'center',
      color: Colors.black,
    },
    text: {
      ...Typography.interRegular,
      fontSize: 16,
      marginTop: 25,
    },
    contentInner: {
      marginTop: 20,
    },
    row: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      marginBottom: 20,
    },
    checkIcon: {
      justifyContent: 'center',
      alignItems: 'center',
      marginBottom: 40,
      marginTop: 10,
    },
    button: {
      width: (width - 100) / 2,
      marginBottom: 0,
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
    sketchWrapper: {
      borderWidth: 1,
      borderColor: Colors.lightGray,
      borderRadius: 8,
      height: 200,
      width: width - 90,
      marginBottom: 20,
    },
    sketch: {
      height: 200,
      width: width - 90,
      marginBottom: 20,
    }
  });

  return { styles };
};

const OrderPickedModal = ({
  visible, onSaveClick, data, loading
}: {
  visible: any, onSaveClick: any, data: any, loading: any
}) => {
  const { styles } = useStyle();
  const { t } = React.useContext(LocalizationContext);
  const isMountedRef = useRef(null);
  const [sketchRef, setSketchRef] = useState(null);
  const [isSketchClearing, setIsSketchClearing] = React.useState(false);
  const [uri, setUri] = React.useState(null);
  
  const color = 0x000000;
  const _width = 5;
  const alpha = 0.8;

  useEffect(() => {
    isMountedRef.current = true;
    if (isMountedRef.current) {
      setUri(null);
    }
    return () => {
      isMountedRef.current = false;
    };
  }, [visible]);

  const save = () => {
    onSaveClick(uri);
  };
  
  const reset = () => {
    setUri(null);
    setIsSketchClearing(true);
    setTimeout(() => setIsSketchClearing(false), 50);
  };
  
  const onChangeAsync = async () => {
    const { uri } = await sketchRef.takeSnapshotAsync({ format: 'png', compress: 0.5 });
    const file = await FileSystem.readAsStringAsync(uri, {
      encoding: FileSystem.EncodingType.Base64,
    });
    setUri(`data:image/png;base64,${file}`);
  };

  return (
    <Modal
      visible={visible}
      transparent
    >
      <View style={styles.modalWrapper}>
        <View style={styles.modalContent}>

          {loading && (
            <View style={styles.loadingWrapper}>
              <ActivityIndicator
                size="large"
                color={Colors.darkBlue}
              />
            </View>
          )}
          <View>
            <Text style={styles.title}>{ t('driver.signature') }</Text>
          </View>
        
          <TouchableWithoutFeedback>
            <View>
              <View style={styles.contentInner}>
                
                <View style={styles.sketchWrapper}>
                  {!isSketchClearing && (
                    <ExpoPixi.Sketch
                      style={styles.sketch}
                      strokeColor={color}
                      strokeWidth={_width}
                      strokeAlpha={alpha}
                      ref={ref => setSketchRef(ref)}
                      onChange={onChangeAsync}
                    />
                  )}
                </View>
               
                <View style={styles.row}>
                  <Button
                    small
                    disabled={loading}
                    style={styles.button}
                    text={t('common.confirm')}
                    onPress={() => {
                      save();
                    }}
                  />
                  
                  <Button
                    small
                    disabled={loading}
                    style={styles.button}
                    text={t('common.reset')}
                    onPress={() => {
                      reset();
                    }}
                  />
                </View>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </View>
    </Modal>
  );
};

OrderPickedModal.propTypes = {
  visible: PropTypes.bool,
  loading: PropTypes.bool,
  onSaveClick: PropTypes.func,
  data: PropTypes.any,
};

OrderPickedModal.defaultProps = {
  visible: false,
  loading: false,
  onSaveClick: () => {},
  data: null,
};

export default OrderPickedModal;
