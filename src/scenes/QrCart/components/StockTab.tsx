import React, { useEffect, useRef, useState } from 'react';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import { View } from 'react-native';
import moment from 'moment';

import LocalizationContext from '../../../context/LocalizationContext';

import { Colors } from '../../../styles';

import SelectField from '../../../components/SelectField';
import Button from '../../../components/Button';
import DatePicker from '../../../components/DatePicker';

import { itemAction } from '../../../actions/action';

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
  items,
  minutes,
  stocks,
  _itemAction,
}: {
  items: any;
  minutes: any;
  stocks: any;
  _itemAction: any;
}) => {
  const { t } = React.useContext(LocalizationContext);
  const isMountedRef = useRef(false);
  const [objectList, setObjectList] = useState([]);
  const [object, setObject] = useState('');
  const [date, setDate] = useState(new Date());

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
    let dateFormatted = moment(date).format('YYYY-MM-DD');
    const formData = new FormData();

    const products = items.map((item) => {
      if(item.type !== 'tool') return {id: item.id, type: item.type, amount: item.amount}
      else {
          let minute = minutes.find((minutesItem) => minutesItem.id === item.id);
        if(minute != undefined) return {id: item.id, type: item.type, minutes: minute.value}
          else return {id: item.id, type: item.type}
      }
    });

    formData.append('items', JSON.stringify(products));
    formData.append('action', 'return_to_stock');
    formData.append('object_id', object);
    formData.append('date', dateFormatted);

    _itemAction(formData);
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
      />

      <DatePicker
        value={date}
        onChange={(value) => {
          setDate(value);
        }}
        maximumDate={new Date()}
      />

      <Button
        small
        text={t('search_item.return_to_stock_all')}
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
  _searchStocks: PropTypes.func,
  stocks: PropTypes.array,
  _itemAction: PropTypes.func,
};

export default connect(mapStateToProps, mapDispatchToProps)(StockTab);
