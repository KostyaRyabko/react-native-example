import { CommonActions } from '@react-navigation/native';

const config = {
  navigator: {},
};

export function setNavigator(nav) {
  if (nav) {
    config.navigator = nav;
  }
}

export function navigate(name, params = {}) {
  if (config.navigator && name) {
    const action = CommonActions.navigate({ name, params });
    config.navigator.dispatch(action);
  }
}

export function reset(name, params = {}) {
  if (config.navigator && name) {
    const resetAction = CommonActions.reset({
      index: 0,
      routes: [
        { name, params },
      ],
    }) 
    config.navigator.dispatch(resetAction);
  }
}

export function goBack() {
  if (config.navigator) {
    const action = CommonActions.back({});
    config.navigator.dispatch(action);
  }
}
