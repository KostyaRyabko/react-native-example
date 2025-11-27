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
import moment from 'moment';

import LocalizationContext from '../../../context/LocalizationContext';

import Button from '../../../components/Button';
import DatePicker from '../../../components/DatePicker';

import { searchObjects, setObjects } from '../../../actions/search';
import { itemAction } from '../../../actions/action';
import Autocomplete from '../../../components/Autocomplete';

const mapStateToProps = (state: any) => {
  return {
    objects: state.search.objects,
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
  _searchObjects,
  _setObjects,
  objects,
  _itemAction,
}: {
  item: any;
  _searchObjects: any;
  _setObjects: any;
  objects: any;
  _itemAction: any;
}) => {
  const { t } = React.useContext(LocalizationContext);
  const isMountedRef = useRef(false);
  const [errors, setErrors] = useState({
    object: [],
  });
  const [objectList, setObjectList] = useState([]);
  const [object, setObject] = useState('');
  const [query, setQuery] = useState('');
  const [date, setDate] = useState(new Date());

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
    }
    return () => {
      isMountedRef.current = false;
    };
  }, [objects]);

  const moveToObject = () => {
    setErrors({
      object: [],
    });
    if (object.length === 0) {
      setErrors({
        ...errors,
        object: [t('common.is_required')],
      });
      return;
    }

    let dateFormatted = moment(date).format('YYYY-MM-DD');
    const formData = new FormData();

    const products = [{ id: item.id, type: item.type }];

    // formData.append('type', item.type);
    // formData.append('id', item.id);
    formData.append('items', JSON.stringify(products));
    formData.append('action', 'move_to_object');
    formData.append('object_id', object);
    formData.append('date', dateFormatted);
    _itemAction(formData);
  };

  const getObjectsList = (value: any) => {
    if (value.length >= 3) {
      const formData = new FormData();
      formData.append('search', value);
      _searchObjects(formData);
    }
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
        error={errors.object.length > 0 ? errors.object : null}
      />

      <DatePicker
        value={date}
        onChange={(value) => {
          setDate(value);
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
  _searchObjects: PropTypes.func,
  _setObjects: PropTypes.func,
  objects: PropTypes.array,
  _itemAction: PropTypes.func,
};

export default connect(mapStateToProps, mapDispatchToProps)(MoveTab);
