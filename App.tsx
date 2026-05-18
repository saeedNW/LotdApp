import React, { JSX, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, BackHandler, View } from 'react-native';
import { WebView } from 'react-native-webview';

function App(): JSX.Element {
  const webviewRef = useRef<WebView>(null);
  const [canGoBack, setCanGoBack] = useState(false);

  // Handle Android Back button
  useEffect(() => {
    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        if (canGoBack && webviewRef.current) {
          webviewRef.current.goBack();
          return true;
        }
        return false;
      },
    );

    return () => subscription.remove();
  }, [canGoBack]);

  return (
    <WebView
      ref={webviewRef}
      source={{ uri: 'https://lotd.fly.dev/' }}
      javaScriptEnabled
      domStorageEnabled
      startInLoadingState
      onNavigationStateChange={state => setCanGoBack(state.canGoBack)}
      renderLoading={() => (
        <View
          // eslint-disable-next-line react-native/no-inline-styles
          style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}
        >
          <ActivityIndicator size="large" />
        </View>
      )}
      onShouldStartLoadWithRequest={request => {
        const allowedHost = 'https://lotd.fly.dev';
        if (!request.url.startsWith(allowedHost)) {
          // block external sites (or open in browser if you want)
          return false;
        }
        return true;
      }}
    />
  );
}

export default App;
