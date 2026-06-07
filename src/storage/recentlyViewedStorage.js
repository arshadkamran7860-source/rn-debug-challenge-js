import AsyncStorage from '@react-native-async-storage/async-storage';

const RECENT_KEY = 'recently_viewed_customers';

export async function getRecentlyViewed() {
  try {
    const raw = await AsyncStorage.getItem(RECENT_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    return [];
  }
}

export async function saveRecentlyViewed(user) {
  if (!user || !user.id) return;
  try {
    const existing = await getRecentlyViewed();
    // Remove duplicate
    const filtered = existing.filter(item => item.id !== user.id);
    // Prepend the new user
    const updated = [user, ...filtered].slice(0, 10);
    await AsyncStorage.setItem(RECENT_KEY, JSON.stringify(updated));
  } catch (e) {
    console.error('Error saving recently viewed user:', e);
  }
}

