import api from './api';

export const getRequest = (url, params = {}) => {
  return api.get(url, { params });
};

export const postRequest = (url, data, contentType = 'application/json') => {
  return api.post(url, data, {
    headers: {
      'Content-Type': contentType,
    },
  });
};

export const putRequest = (url, data, contentType = 'application/json') => {
  return api.put(url, data, {
    headers: {
      'Content-Type': contentType,
    },
  });
};

export const patchRequest = (url, data, contentType = 'application/json') => {
  return api.patch(url, data, {
    headers: {
      'Content-Type': contentType,
    },
  });
};

export const deleteRequest = (url, data = {}, contentType = 'application/json') => {
  return api.delete(url, {
    data,
    headers: {
      'Content-Type': contentType,
    },
  });
};
