import 'react-native-gesture-handler';
import React, { useEffect } from 'react';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import i18n from 'i18n-js';
import { store, persistor } from './src/store';
import AppContainer from './src/containers/AppContainer';
import {LogBox, View, Text} from 'react-native';
import { getData } from './src/services/localStorage';
import { registerForPushNotifications } from './src/services/permisions/push';
import Bugsnag from '@bugsnag/expo';

import LocalizationContext from './src/context/LocalizationContext';

LogBox.ignoreAllLogs();


Bugsnag.start({
    apiKey: '',
    // releaseStage: 'production',
    appVersion: '1.22.0',
    onError: function (event) {
        event.addMetadata('company', {
            name: "Acme Co.",
            country: "uk"
        })
    }
});

const ErrorBoundary = Bugsnag.getPlugin('react').createErrorBoundary(React)

const ErrorView = () => {
    <View>
        <Text>Inform users of an error in the component tree.</Text>
    </View>
}


const App = () => {
  const [locale, setLocale] = React.useState('sv');
  const localizationContext = React.useMemo(
    () => ({
      t: (scope: any, options: any) => i18n.t(scope, { locale, ...options }),
      locale,
      setLocale,
    }),
    [locale],
  );

  useEffect(() => {
    registerForPushNotifications();
  }, []);

    useEffect(() => {
        const handleError = (error) => {
            Bugsnag.notify(error);
        };

        window.onerror = (message, source, lineno, colno, error) => {
            handleError(error || new Error(message));
        };

        window.onunhandledrejection = (event) => {
            handleError(event.reason);
        };
    }, []);

  useEffect(() => {
    getData('app_lang').then((result) => {
      if (result !== null) {
        return setLocale(result);
      }
    });
  }, []);

  return (
    <ErrorBoundary FallbackComponent={ErrorView}>
        <Provider store={store}>
          <PersistGate loading={null} persistor={persistor}>
            <LocalizationContext.Provider value={localizationContext}>
                    <AppContainer />
            </LocalizationContext.Provider>
          </PersistGate>
        </Provider>
    </ErrorBoundary>
  );
};

export default App;
