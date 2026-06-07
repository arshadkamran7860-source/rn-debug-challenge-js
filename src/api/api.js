import axios from 'axios';
import { API_BASE_URL } from './baseUrl';

const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use(
  (config) => {
    console.log("------------------ API REQUEST ------------------");
    const fullUrl = config.url?.startsWith('http') ? config.url : `${config.baseURL || ''}${config.url}`;
    console.log("METHOD::>", config.method?.toUpperCase());
    console.log("URL::>", fullUrl);
    console.log("HEADERS::>", JSON.stringify(config.headers, null, 2));
    console.log("PAYLOAD::>", JSON.stringify(config.data, null, 2));
    console.log("-------------------------------------------------");
    return config;
  },
  (error) => {
    console.error("API REQUEST ERROR::>", error);
    return Promise.reject(error);
  }
);

api.interceptors.response.use(
  (response) => {
    const fullUrl = response.config.url?.startsWith('http') ? response.config.url : `${response.config.baseURL || ''}${response.config.url}`;
    console.log("------------------ API RESPONSE -----------------");
    console.log("STATUS::>", response.status);
    console.log("URL::>", fullUrl);
    console.log("DATA::>", JSON.stringify(response.data, null, 2));
    console.log("-------------------------------------------------");
    return response;
  },
  (error) => {
    const fullUrl = error.config?.url?.startsWith('http') ? error.config.url : `${error.config?.baseURL || ''}${error.config?.url}`;
    console.log("------------------ API RESPONSE ERROR -----------");
    console.log("MESSAGE::>", error.message);
    console.log("CODE::>", error.code);
    console.log("STATUS::>", error.response?.status);
    console.log("URL::>", fullUrl);
    console.log("ERROR DATA::>", JSON.stringify(error.response?.data, null, 2));
    console.log("-------------------------------------------------");
    return Promise.reject(error);
  }
);

export default api;
