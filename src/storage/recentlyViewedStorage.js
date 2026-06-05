import AsyncStorage from '@react-native-async-storage/async-storage';

const RECENT_KEY = 'recently_viewed_customers';

export async function getRecentlyViewed() {
  const raw = await AsyncStorage.getItem(RECENT_KEY);
  return raw ? JSON.parse(raw) : [];
}

export async function saveRecentlyViewed(user) {
  const existing = await getRecentlyViewed();
  existing.push(user);
  await AsyncStorage.setItem(RECENT_KEY, JSON.stringify(existing));
}
