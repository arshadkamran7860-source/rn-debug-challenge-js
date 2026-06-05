const BASE_URL = 'https://dummyjson.com';

export async function fetchUsers(limit = 20, skip = 0, search = '') {
  const endpoint =
    search.trim().length > 0
      ? `${BASE_URL}/users/search?q=${encodeURIComponent(
          search,
        )}&limit=${limit}&skip=${skip}`
      : `${BASE_URL}/users?limit=${limit}&skip=${skip}`;

  const response = await fetch(endpoint);

  return response.json();
}
