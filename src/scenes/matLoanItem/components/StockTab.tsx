import React, { useEffect, useRef, useState } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import {
  SafeAreaView,
  View,
  Text,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import moment from 'moment';

import LocalizationContext from '../../../context/LocalizationContext';

import { Colors } from '../../../styles';

import SelectField from '../../../components/SelectField';
import Button from '../../../components/Button';
import TextField from '../../../components/TextField';
import DatePicker from '../../../components/DatePicker';

import { itemAction } from '../../../actions/action';

import withValidation from '../../../hoc/withValidation';


const translatedErrors = {
  amount: [
    {
      before: "Amount can't be blank",
      after: 'Beloppet kan inte vara tomt',
    },
  ],
  object: [
    {
      before: "Object can't be blank",
      after: 'Objektet kan inte vara tomt',
    },
  ],
};

const mapStateToProps = (state: any) => {
  return {
    stocks: state.search.stocks,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    _itemAction: (value: any) => dispatch(itemAction(value)),
  };
};

const StockTab = ({
  item,
  stocks,
  _itemAction,
  errors,
  validateField,
  validateForm,
}: {
  item: any;
  stocks: any;
  _itemAction: any;
  errors: any;
  validateField: any;
  validateForm: any;
}) => {
  const { t } = React.useContext(LocalizationContext);
  const isMountedRef = useRef(false);
  const [objectList, setObjectList] = useState([]);
  const [object, setObject] = useState('');
  const [date, setDate] = useState(new Date());
  const [amount, setAmount] = useState('');

  useEffect(() => {
    isMountedRef.current = true;
    if (isMountedRef.current) {
      let _objList = stocks.map((item: any) => {
        if (item.default) {
          setObject(item.id);
        }
        return {
          label: item.name,
          value: item.id,
        };
      });
      setObjectList(_objList);
    }
    return () => {
      isMountedRef.current = false;
    };
  }, [stocks]);

  const returnToStock = () => {
    const isValid = validateForm({ object, amount }, true);
    if (isValid) {
      let dateFormatted = moment(date).format('YYYY-MM-DD');
      const formData = new FormData();
      // formData.append('type', item.type);
      // formData.append('id', item.id);

      const products = [{ id: item.id, type: item.type, amount }];

      formData.append('items', JSON.stringify(products));

      formData.append('action', 'return_to_stock');
      formData.append('object_id', object);
      formData.append('amount', amount);
      formData.append('date', dateFormatted);
      _itemAction(formData);
    }
  };

  const getTranslations = (_errors, key) => {
    const tempArr = [];

    _errors.forEach((value, i) => {
      translatedErrors[key].forEach((_value) =>
        _value.before === value ? tempArr.push(_value.after) : value,
      );
    });
    return tempArr;
  };

  return (
    <View>
      <SelectField
        value={object}
        onChange={(value) => {
          setObject(value);
        }}
        items={objectList}
        placeholder={{
          label: t('search_item.select_object'),
          color: Colors.placeholderText,
        }}
        error={errors ? errors.object : null}
      />

      <DatePicker
        value={date}
        onChange={(value) => {
          setDate(value);
        }}
        // maximumDate={new Date()}
      />

      <TextField
        value={amount}
        type='number'
        placeholder={t('search_item.enter_amount')}
        onChange={(value) => {
          setAmount(value);
        }}
        error={
          // errors ? errors.amount : null
          Object.values(errors).length !== 0 && errors.amount
            ? getTranslations(errors.amount, 'amount')
            : null
        }
        validateOnEndEditing={() => {
          validateField('amount', amount);
        }}
      />

      <Button
        small
        text={t('search_item.return_to_stock')}
        onPress={() => {
          returnToStock();
        }}
      />
    </View>
  );
};

StockTab.propTypes = {
  navigation: PropTypes.object,
  route: PropTypes.object,
  item: PropTypes.any,
  _searchStocks: PropTypes.func,
  stocks: PropTypes.array,
  _itemAction: PropTypes.func,
};

const validationRules = {
  amount: {
    presence: { allowEmpty: false },
  },
  object: {
    presence: { allowEmpty: false },
  },
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withValidation(StockTab, validationRules));
