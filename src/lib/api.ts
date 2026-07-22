import axios from "axios";

export const API_BASE_URL = "http://191.252.202.146:8093";
export const API_TOKEN = "0c5d6f29afbad57d4550bd33f0813626";

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  config.headers.Authorization = `Bearer ${API_TOKEN}`;

  if (__DEV__) {
    const method = (config.method ?? "GET").toUpperCase();
    const url = `${config.baseURL ?? ""}${config.url ?? ""}`;
    console.log(`[API] → ${method} ${url}`, {
      params: config.params,
      data: config.data,
      headers: config.headers,
    });
  }

  return config;
});

api.interceptors.response.use(
  (response) => {
    if (__DEV__) {
      const method = (response.config.method ?? "GET").toUpperCase();
      const url = `${response.config.baseURL ?? ""}${response.config.url ?? ""}`;
      console.log(`[API] ← ${response.status} ${method} ${url}`, {
        data: response.data,
      });
    }

    return response;
  },
  (error) => {
    if (__DEV__) {
      const config = error.config;
      const method = (config?.method ?? "GET").toUpperCase();
      const url = `${config?.baseURL ?? ""}${config?.url ?? ""}`;
      console.log(`[API] ✕ ${error.response?.status ?? "NETWORK"} ${method} ${url}`, {
        data: error.response?.data,
        message: error.message,
      });
    }

    return Promise.reject(error);
  },
);
