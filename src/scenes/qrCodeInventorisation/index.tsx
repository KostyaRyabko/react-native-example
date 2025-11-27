import React, { useContext, useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  TouchableOpacity,
  Modal,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { ScrollView } from 'react-native-gesture-handler';
import { Entypo } from '@expo/vector-icons';

import { getCart, getUser } from '../../selectors';
import LocalizationContext from '../../context/LocalizationContext';
import KeyboardAvoidingComponent from '../../components/KeyboardAvoidingComponent';
import TextField from '../../components/TextField';
import Button from '../../components/Button';
import {modalStyle} from '../driverPick/style';
import { Colors, useCommonStyle } from '../../styles';
import { orderStyle } from '../orderItem/style';
import { clearQrCart } from '../../actions/search';
import { updateInvent } from '../../actions/driver';
import { pipe } from '../../utils';

const QrCodeInventorisation = ({ navigation }): JSX.Element => {
  const dispatch = useDispatch();
  const {textInputStyles} = orderStyle();
  const {modalStyles} = modalStyle();
  const {common} = useCommonStyle();
  const [invent_item] = useSelector(getCart);
  const user = useSelector(getUser);

  const isMountedRef = useRef(null);
  const [newAmount, setNewAmount] = useState<number>(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    isMountedRef.current = true;
    if (isMountedRef.current) {
      invent_item && setNewAmount(invent_item.amount);
    }
    return () => {
      isMountedRef.current = false;
    };
  }, [invent_item]);

  const { t } = useContext(LocalizationContext);

  const updateInventItem = (): void => {
    const { id, type, amount } = invent_item;

    const formData = new FormData();
    formData.append('id', id as string);
    formData.append('type', type);
    //@ts-expect-error
    formData.append('old_amount', amount);
    //@ts-expect-error
    formData.append('new_amount', newAmount);

    dispatch(updateInvent(formData));
    //pipe(updateInvent, dispatch)(formData);
    setOpen(false);
  };

  const getTextColor = () => {
    if (+newAmount < +invent_item.amount) return '#EB1242';
    if (+newAmount > +invent_item.amount) return '#79F2C0';
    return Colors.darkGray;
  };

  return (
    <>
      <Modal visible={open} transparent>
        <View style={modalStyles.modalWrapper}>
          <View style={modalStyles.modalContent}>
            <Text
              style={{
                ...modalStyles.headerTitle,
                textAlign: 'center',
                fontSize: 16,
              }}
            >
              {t('invent.question')} {newAmount}?
            </Text>
            <View style={modalStyles.buttonsWrapper}>
              <Button
                small
                style={{ ...modalStyles.button, width: 100 }}
                text={t('invent.save')}
                onPress={() => updateInventItem()}
              />

              <Button
                small
                style={{ ...modalStyles.button, width: 100 }}
                text={t('common.cancel')}
                onPress={() => setOpen(false)}
              />
            </View>
          </View>
        </View>
      </Modal>
      <KeyboardAvoidingComponent>
        <SafeAreaView style={modalStyles.container}>
          {invent_item && (
            <View style={common.header}>
              <TouchableOpacity
                style={common.headerBtn}
                onPress={() => {
                  pipe(clearQrCart, dispatch)('');
                  navigation.goBack();
                }}
              >
                <Entypo
                  name='chevron-thin-left'
                  size={34}
                  color={Colors.primary}
                />
              </TouchableOpacity>
              <Text style={common.headerId}>
                {invent_item.type} #{invent_item.id}
              </Text>
              {/* <View style={common.itemPositionsWrapper}>
              <Text style={common.itemPositions}>{invent_item.positionId}</Text>
            </View> */}
            </View>
          )}
          <ScrollView bounces={false}>
            <View style={modalStyles.containerInner}>
              {invent_item && (
                <View>
                  <View style={modalStyles.headerBar}>
                    <View style={{ ...common.infoRow, ...common.withBorder }}>
                      <View style={modalStyles.headerRow}>
                        <Text style={common.objectTitle}>
                          {t('invent.code')}: {invent_item.code}
                        </Text>
                      </View>
                    </View>
                  </View>

                  <View style={{ ...common.infoRow, ...common.withBorder }}>
                    <View style={modalStyles.headerRow}>
                      <Text style={common.objectTitle}>
                        {t('invent.name')}: {invent_item.name}
                      </Text>
                    </View>
                  </View>

                  <View style={{ ...common.infoRow, ...common.withBorder }}>
                    <View style={modalStyles.headerRow}>
                      <Text style={common.objectTitle}>
                        {t('invent.lager')}: {user.defaultLagerName ?? '-'}
                      </Text>
                    </View>
                  </View>

                  {invent_item.shelfName != '' && (
                      <View style={{ ...common.infoRow, ...common.withBorder }}>
                        <View style={modalStyles.headerRow}>
                          <Text style={common.objectTitle}>
                            {t('invent.shelf')}: {invent_item.shelfName}
                          </Text>
                        </View>
                      </View>
                  )}

                  <View style={{ ...common.infoRow, ...common.withBorder }}>
                    <View style={modalStyles.headerRow}>
                      <Text style={common.objectTitle}>
                        {t('invent.quantity')}: {invent_item.amount}
                      </Text>
                    </View>
                  </View>

                  <View style={{ ...common.infoRow, ...common.withBorder }}>
                    <View style={modalStyles.headerRow}>
                      <Text style={common.objectTitle}>
                        {t('invent.new_quantity')}:
                      </Text>
                      <TextField
                        style={{
                          ...{
                            ...textInputStyles,
                            input: {
                              ...textInputStyles.input,
                              color: getTextColor(),
                            },
                          },
                        }}
                        width={100}
                        type="number"
                        value={newAmount.toString()}
                        onChange={(value) => {
                          setNewAmount(value);
                        }}
                      />
                    </View>
                  </View>
                </View>
              )}
              <Button
                small
                style={modalStyles.button}
                text={t('invent.save')}
                disabled={newAmount <= 0}
                onPress={() => {
                  // updateInventItem();
                  setOpen(true);
                }}
              />
            </View>
          </ScrollView>
        </SafeAreaView>
      </KeyboardAvoidingComponent>
    </>
  );
};

export default QrCodeInventorisation;
