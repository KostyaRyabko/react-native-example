import i18n from 'i18n-js';
import en from './en/en.json';
import sv from './sv/sv.json';
import { getData, storeData } from '../services/localStorage';

const availableLangs = [
  'sv',
  'en'
];

i18n.fallbacks = true;
i18n.translations = {
  en,
  sv,
};

export const loadLocale = () => {
  getData('app_lang')
    .then((result) => {
      if (availableLangs.includes(result)) {
        i18n.locale = result;
      } else {
        i18n.locale = 'sv';
      }
    });
};

export const storeLocale = (locale) => {
  storeData('app_lang', locale);
};

export default i18n;
