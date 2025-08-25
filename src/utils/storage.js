import AsyncStorage from '@react-native-async-storage/async-storage';
import { DEFAULT_URL, STORAGE_KEY } from './constants';

export const saveUrl = async (url) => {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, url);
    return true;
  } catch (error) {
    console.error('URL 저장 중 오류 발생:', error);
    return false;
  }
};

export const getUrl = async () => {
  try {
    const url = await AsyncStorage.getItem(STORAGE_KEY);
    return url || DEFAULT_URL;
  } catch (error) {
    console.error('URL 불러오기 중 오류 발생:', error);
    return DEFAULT_URL;
  }
};

export const clearUrl = async () => {
  try {
    await AsyncStorage.removeItem(STORAGE_KEY);
    return true;
  } catch (error) {
    console.error('URL 삭제 중 오류 발생:', error);
    return false;
  }
};
