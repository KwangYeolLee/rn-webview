import { useState, useEffect } from 'react';
import {
  View,
  StyleSheet,
  Text,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
} from 'react-native';
import PropTypes from 'prop-types';
import { getUrl, saveUrl, clearUrl } from '../utils/storage';
import { DEFAULT_URL } from '../utils/constants';
import CustomButton from '../components/CustomButton';
import CustomInput from '../components/CustomInput';
import SectionHeader from '../components/SectionHeader';

const SettingsScreen = ({ navigation }) => {
  const [url, setUrl] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    loadCurrentUrl();
  }, []);

  const loadCurrentUrl = async () => {
    const currentUrl = await getUrl();
    setUrl(currentUrl);
  };

  const handleSave = async () => {
    if (!url.trim()) {
      Alert.alert('오류', 'URL을 입력해주세요.');
      return;
    }

    // URL 형식 검증
    const urlPattern = /^https?:\/\/.+/;
    if (!urlPattern.test(url.trim())) {
      Alert.alert('오류', '올바른 URL 형식을 입력해주세요. (http:// 또는 https://로 시작해야 합니다)');
      return;
    }

    setIsLoading(true);
    try {
      const success = await saveUrl(url.trim());
      if (success) {
        Alert.alert('성공', 'URL이 저장되었습니다.', [
          { text: '확인', onPress: () => navigation.goBack() }
        ]);
      } else {
        Alert.alert('오류', 'URL 저장에 실패했습니다.');
      }
    } catch (error) {
      Alert.alert('오류', 'URL 저장 중 문제가 발생했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleClear = async () => {
    Alert.alert(
      '초기화',
      '저장된 URL을 삭제하시겠습니까?',
      [
        { text: '취소', style: 'cancel' },
        {
          text: '삭제',
          style: 'destructive',
                     onPress: async () => {
             const success = await clearUrl();
             if (success) {
               setUrl(DEFAULT_URL);
               Alert.alert('완료', 'URL이 초기화되었습니다.');
             }
           }
        }
      ]
    );
  };

  const handleReset = () => {
    setUrl(DEFAULT_URL);
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar hidden={true} />
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backButtonText}>← 뒤로</Text>
        </TouchableOpacity>
        <Text style={styles.title}>설정</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        <SectionHeader
          title="웹뷰 URL 설정"
          description="웹뷰에서 표시할 웹페이지의 URL을 입력하세요."
        />

        <CustomInput
          label="URL"
          value={url}
          onChangeText={setUrl}
          placeholder="https://example.com"
          autoCapitalize="none"
          autoCorrect={false}
          keyboardType="url"
          returnKeyType="done"
        />

        <View style={styles.buttonContainer}>
          <CustomButton
            title="저장"
            onPress={handleSave}
            variant="primary"
            loading={isLoading}
            disabled={isLoading}
          />

          <CustomButton
            title="기본값으로 초기화"
            onPress={handleReset}
            variant="success"
          />

          <CustomButton
            title="저장된 URL 삭제"
            onPress={handleClear}
            variant="danger"
          />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  backButton: {
    padding: 5,
  },
  backButtonText: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '600',
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  placeholder: {
    width: 50,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 20,
  },
  buttonContainer: {
    gap: 15,
  },
});

SettingsScreen.propTypes = {
  navigation: PropTypes.object.isRequired,
};

export default SettingsScreen;
