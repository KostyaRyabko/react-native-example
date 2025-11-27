import React from 'react';
import PropTypes from 'prop-types';
import { WebView } from 'react-native-webview';
import { connect } from 'react-redux';

const mapStateToProps = () => {
  return {};
};

const mapDispatchToProps = (dispatch) => {
  return {
  };
};

const WebViewScreen = ({
  navigation, route,
}) => {
  const { startUri, redirectUrl } = route.params;
  let webview: WebView | null;
  const handleWebViewNavigationStateChange = (newNavState) => {
    const { url } = newNavState;
    if (url.includes(redirectUrl) && redirectUrl !== null) {
      if (webview !== null) {
        webview.stopLoading();
      }
      navigation.navigate('LoginScreen');
    }
  };

  return (
    <WebView
      ref={(ref) => (webview = ref)}
      source={{ uri: startUri }}
      onNavigationStateChange={handleWebViewNavigationStateChange}
    />
  );
};

WebViewScreen.propTypes = {
  route: PropTypes.object.isRequired,
};

export default connect(mapStateToProps, mapDispatchToProps)(WebViewScreen);
