import { getRequest } from './apiService';
import { APIS } from './apiSheet';

export async function fetchUsers(limit = 20, skip = 0, search = '') {
  const query = search.trim();
  const url = query.length > 0 ? APIS.SEARCH_USERS : APIS.GET_USERS;
  const params = query.length > 0 
    ? { q: query, limit, skip } 
    : { limit, skip };

  const response = await getRequest(url, params);
  return response.data;
}

export async function fetchUserById(id) {
  const url = APIS.GET_USER_BY_ID(id);
  const response = await getRequest(url);
  return response.data;
}
