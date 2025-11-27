import React from 'react';
import { WebView } from 'react-native-webview';

class LinkWebsiteScreen extends React.Component {
  render() {
    return <WebView source={{ uri: 'https://nxbtuphap.moj.gov.vn' }} />;
  }
}

export default LinkWebsiteScreen;
