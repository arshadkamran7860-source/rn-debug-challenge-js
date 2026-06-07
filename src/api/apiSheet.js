import { API_BASE_URL } from './baseUrl';

export const APIS = {
  GET_USERS: `${API_BASE_URL}/users`,
  SEARCH_USERS: `${API_BASE_URL}/users/search`,
  GET_USER_BY_ID: (id) => `${API_BASE_URL}/users/${id}`,
};
