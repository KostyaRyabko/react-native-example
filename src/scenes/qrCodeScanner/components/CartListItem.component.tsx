import React from 'react';
import { View, Text, StyleSheet, TextInput } from 'react-native';

import { ProductProps } from '../../../types';

interface Props {
  product: ProductProps;
  handleItemsCount: any;
}

const styles = StyleSheet.create({
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 12,
    color: '#fff',
    flex: 1.2,
  },
  quantity: {
    fontSize: 16,
    color: '#f2f2f2',
    flex: 0.5,
    textAlign: 'center',
    height: 25,
  },
  input: {
    borderBottomColor: '#fff',
    borderBottomWidth: 1,
    color: '#fff',
  },
  type: {
    fontSize: 13,
    color: '#f2f2f2f2',
    flex: 1,
    paddingLeft: 5,
  },
});

const CartListItem = ({ product, handleItemsCount }: Props): JSX.Element => {
  return (
    <View style={styles.item}>
      <Text style={styles.title}>{product.name}</Text>
      <Text style={styles.type}>{product.type}</Text>
      {product.type !== 'tool' ? (
        <TextInput
          keyboardType='numeric'
          style={{ ...styles.quantity, ...styles.input }}
          defaultValue={String(product.amount)}
          onChangeText={(value) => handleItemsCount(product.id, value)}
        />
      ) : (
        <Text style={styles.quantity}>{product.amount}</Text>
      )}
    </View>
  );
};

export default CartListItem;
