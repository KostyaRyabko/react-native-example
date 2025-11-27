import React, { useContext, useState } from 'react';
import { View, Text, SafeAreaView, TouchableOpacity } from 'react-native';
import { connect } from 'react-redux';
import { FontAwesome } from '@expo/vector-icons';

import ToolItem from '../toolItem/ListToolItem.component';
import MatLoadItem from '../matLoanItem/ListMoanItem.component';
import { getCart } from '../../selectors';
import KeyboardAvoidingComponent from '../../components/KeyboardAvoidingComponent';
import {useStyle} from '../toolItem/style';
import { Colors } from '../../styles';

import LocalizationContext from '../../context/LocalizationContext';
import { ScrollView } from 'react-native-gesture-handler';
import { clearQrCart } from '../../actions/search';

import StockTab from './components/StockTab';
import MoveTab from './components/MoveTab';
import ReserveTab from './components/ReserveTab';
import Redirect from './components/EmptyRedirect';

const mapStateToProps = (state) => ({
  qrCart: getCart(state),
});

const mapDispatchToProps = (dispatch) => {
  return {
    _clearQrCart: () => dispatch(clearQrCart()),
  };
};

const QrCartView = ({ navigation, qrCart, _clearQrCart }): JSX.Element => {
  const { t } = useContext(LocalizationContext);
  const { styles } = useStyle();

  const [activeTab, setActiveTab] = useState('stock');
  const [toolMinutes, setToolMinutes] = useState([]);

  const onSetMinutes = (value) => {
    let index = toolMinutes.findIndex((item) => item.id === value.id);
    if(index === -1)
      setToolMinutes([...toolMinutes, value]);
    else {
      let tmpToolMinutes = toolMinutes;
      tmpToolMinutes.splice(index, 1, value);
      setToolMinutes([...tmpToolMinutes]);
    }
  }

  return (
    <KeyboardAvoidingComponent>
      <SafeAreaView style={styles.containerWrapper}>
        <ScrollView>
          <View style={styles.container}>
            <View style={styles.headerNav}>
              <TouchableOpacity
                style={styles.headerBtn}
                onPress={() => {
                  _clearQrCart();
                  navigation.navigate('SearchItemScreen');
                }}
              >
                <FontAwesome
                  name='arrow-left'
                  size={34}
                  color={Colors.darkGray}
                />
              </TouchableOpacity>
            </View>
            {qrCart !== null && qrCart.length !== 0 ? (
              <>
                {qrCart.map((product) =>
                  product.type === 'loan' ? (
                    <MatLoadItem product={product} />
                  ) : (
                    <ToolItem product={product} activeTab={activeTab} onSetMinutes={onSetMinutes} />
                  ),
                )}
                <View style={styles.tabs}>
                  <TouchableOpacity
                    style={[
                      styles.tab,
                      activeTab === 'stock' ? styles.tabActive : {},
                    ]}
                    onPress={() => {
                      setActiveTab('stock');
                    }}
                  >
                    <Text style={styles.tabText}>{t('search_item.stock')}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[
                      styles.tab,
                      activeTab === 'move' ? styles.tabActive : {},
                    ]}
                    onPress={() => {
                      setActiveTab('move');
                    }}
                  >
                    <Text style={styles.tabText}>{t('search_item.move')}</Text>
                  </TouchableOpacity>
                  
                  <TouchableOpacity
                    style={[
                      styles.tab,
                      activeTab === 'reserve' ? styles.tabActive : {},
                    ]}
                    onPress={() => {
                      setActiveTab('reserve');                      
                    }}
                  >
                    <Text style={styles.tabText}>{t('search_item.reserve')}</Text>
                  </TouchableOpacity>
                </View>

                {activeTab === 'stock' && <StockTab items={qrCart} minutes={toolMinutes} />}

                {activeTab === 'move' && (
                  // @ts-expect-error
                  <MoveTab items={qrCart} minutes={toolMinutes} />
                )}
                
                {activeTab === 'reserve' && (
                  // @ts-expect-error
                  <ReserveTab items={qrCart} 
                  />
                )}
              </>
            ) : (
              <Redirect navigation={navigation} />
            )}

            {qrCart === null && (
              <View>
                <Text>{t('common.loading')}...</Text>
              </View>
            )}
          </View>
        </ScrollView>
      </SafeAreaView>
    </KeyboardAvoidingComponent>
  );
};

export default connect(mapStateToProps, mapDispatchToProps)(QrCartView);
