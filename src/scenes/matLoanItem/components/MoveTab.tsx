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
import withValidation from '../../../hoc/withValidation';

import { Colors } from '../../../styles';

import SelectField from '../../../components/SelectField';
import Button from '../../../components/Button';
import TextField from '../../../components/TextField';
import DatePicker from '../../../components/DatePicker';

import { searchObjects, setObjects } from '../../../actions/search';
import { itemAction } from '../../../actions/action';
import Autocomplete from '../../../components/Autocomplete';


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
    objects: state.search.objects,
    stocks: state.search.stocks,
  };
};

const mapDispatchToProps = (dispatch: any) => {
  return {
    _searchObjects: (value: any) => dispatch(searchObjects(value)),
    _setObjects: (value: any) => dispatch(setObjects(value)),
    _itemAction: (value: any) => dispatch(itemAction(value)),
  };
};

const MoveTab = ({
  item,
  stocks,
  _searchObjects,
  _setObjects,
  objects,
  _itemAction,
  errors,
  validateField,
  validateForm,
}: {
  item: any;
  stocks: any;
  _searchObjects: any;
  _setObjects: any;
  objects: any;
  _itemAction: any;
  errors: any;
  validateField: any;
  validateForm: any;
}) => {
  const { t } = React.useContext(LocalizationContext);
  const isMountedRef = useRef(false);
  const [objectList, setObjectList] = useState([]);
  const [stocksList, setStocksList] = useState([]);
  const [object, setObject] = useState('');
  const [stock, setStock] = useState('');
  const [query, setQuery] = useState('');
  const [date, setDate] = useState(new Date());
  const [amount, setAmount] = useState('');

  useEffect(() => {
    isMountedRef.current = true;
    if (isMountedRef.current) {
      let _objList = objects.map((item: any) => {
        if (item.default) {
          setObject(item.id);
        }
        return {
          label: `${item.code} - ${item.name}`,
          value: item.id,
        };
      });
      setObjectList(_objList);

      let _stocksList = stocks.map((item: any) => {
        if (item.default) {
          setStock(item.id);
        }
        return {
          label: item.name,
          value: item.id,
        };
      });
      setStocksList(_stocksList);
    }
    return () => {
      isMountedRef.current = false;
    };
  }, [objects, stocks]);

  const moveToObject = () => {
    const isValid = validateForm({ object, amount, stock }, true);
    if (isValid) {
      let dateFormatted = moment(date).format('YYYY-MM-DD');
      const formData = new FormData();

      const products = [{ id: item.id, type: item.type, amount }];

      formData.append('items', JSON.stringify(products));

      // formData.append('type', item.type);
      // formData.append('id', item.id);
      formData.append('action', 'move_to_object');
      formData.append('object_id', object);
      formData.append('stock_id', stock);
      formData.append('amount', amount);
      formData.append('date', dateFormatted);
      _itemAction(formData);
    }
  };

  const getObjectsList = (value: any) => {
    if (value.length >= 3) {
      const formData = new FormData();
      formData.append('search', value);
      _searchObjects(formData);
    }
  };

  console.log(errors, 'erreos');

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
      <Autocomplete
        value={query}
        items={query.length > 0 ? objectList : []}
        onChange={(value) => {
          setQuery(value);
          getObjectsList(value);
          setObject('');
        }}
        onItemSelect={(item) => {
          setQuery(item.label);
          setObject(item.value);
          _setObjects([]);
          setObjectList([]);
        }}
        placeholder={t('search_item.search_object')}
        error={
          Object.values(errors).length !== 0 && errors.object
            ? getTranslations(errors.object, 'object')
            : null
          //errors ? errors.object : null
        }
      />

      <SelectField
        value={stock}
        onChange={(value) => {
          setStock(value);
        }}
        items={stocksList}
        placeholder={{
          label: t('search_item.select_object'),
          color: Colors.placeholderText,
        }}
        error={errors ? errors.stock : null}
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
          Object.values(errors).length !== 0 && errors.amount
            ? getTranslations(errors.amount, 'amount')
            : null
          //  errors ? errors.amount : null
        }
        validateOnEndEditing={() => {
          validateField('amount', amount);
        }}
      />

      <Button
        small
        text={t('search_item.move_to_object')}
        onPress={() => {
          moveToObject();
        }}
      />
    </View>
  );
};

MoveTab.propTypes = {
  item: PropTypes.any,
  _searchObjects: PropTypes.func,
  _setObjects: PropTypes.func,
  objects: PropTypes.array,
  _itemAction: PropTypes.func,
};

const validationRules = {
  amount: {
    presence: { allowEmpty: false },
  },
  object: {
    presence: { allowEmpty: false },
  },
  stock: {
    presence: { allowEmpty: false },
  },
};

export default connect(
  mapStateToProps,
  mapDispatchToProps,
)(withValidation(MoveTab, validationRules));
