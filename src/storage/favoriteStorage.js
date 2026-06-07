import AsyncStorage from '@react-native-async-storage/async-storage';

const FAVORITES_KEY = 'favorite_customers';

export async function getFavoriteUsers() {
  const raw = await AsyncStorage.getItem(FAVORITES_KEY);
  if (!raw) {
    return [];
  }
  try {
    return JSON.parse(raw);
  } catch (e) {
    return [];
  }
}

export async function saveFavoriteUsers(users) {
  await AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(users));
}

