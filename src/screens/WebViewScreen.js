import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, Alert, StatusBar } from 'react-native';
import { WebView } from 'react-native-webview';
import PropTypes from 'prop-types';
import { getUrl } from '../utils/storage';
import { useFocusEffect } from '@react-navigation/native';
import { DEFAULT_URL } from '../utils/constants';

const WebViewScreen = ({ navigation }) => {
  const [url, setUrl] = useState(DEFAULT_URL);
  const [isLoading, setIsLoading] = useState(true);

  useFocusEffect(
    React.useCallback(() => {
      loadSavedUrl();
    }, [])
  );

  const loadSavedUrl = async () => {
    const savedUrl = await getUrl();
    if (savedUrl !== url) {
      setUrl(savedUrl);
      setIsLoading(true);
    } else {
      // URL이 변경되지 않았을 때도 로딩 상태를 false로 설정
      setIsLoading(false);
    }
  };

  const handleSettingsPress = () => {
    navigation.navigate('Settings');
  };

  const handleNavigationStateChange = (navState) => {
    // 로딩 상태가 false일 때만 상태를 업데이트하여 중복 호출 방지
    if (!navState.loading) {
      setIsLoading(false);
    }
  };

  const handleError = (syntheticEvent) => {
    const { nativeEvent } = syntheticEvent;
    Alert.alert('오류', '웹페이지를 불러올 수 없습니다.');
  };

  return (
    <View style={styles.container}>
      <StatusBar hidden={true} />
      
      <WebView
        source={{ uri: url }}
        style={styles.webview}
        onNavigationStateChange={handleNavigationStateChange}
        onLoadStart={() => setIsLoading(true)}
        onLoadEnd={() => setIsLoading(false)}
        onError={handleError}
        startInLoadingState={true}
        javaScriptEnabled={true}
        domStorageEnabled={true}
        allowsInlineMediaPlayback={true}
      />
      
      {/* 떠 있는 설정 버튼 */}
      <TouchableOpacity style={styles.floatingSettingsButton} onPress={handleSettingsPress}>
        <Text style={styles.floatingSettingsButtonText}>설정</Text>
      </TouchableOpacity>
      
      {isLoading && (
        <View style={styles.loadingOverlay}>
          <Text style={styles.loadingText}>로딩 중...</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  webview: {
    flex: 1,
  },
  floatingSettingsButton: {
    position: 'absolute',
    bottom: 30,
    right: 20,
    backgroundColor: 'rgba(0, 122, 255, 0.9)',
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  floatingSettingsButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 18,
    color: '#666',
  },
});

WebViewScreen.propTypes = {
  navigation: PropTypes.object.isRequired,
};

export default WebViewScreen;
