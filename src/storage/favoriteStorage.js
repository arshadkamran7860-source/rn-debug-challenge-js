import AsyncStorage from '@react-native-async-storage/async-storage';

const FAVORITES_KEY = 'favorite_customer_ids';

export async function getFavoriteIds() {
  const raw = await AsyncStorage.getItem(FAVORITES_KEY);
  if (!raw) {
    return [];
  }
  return JSON.parse(raw);
}

export async function saveFavoriteIds(ids) {
  await AsyncStorage.setItem('favorites', JSON.stringify(ids));
}
