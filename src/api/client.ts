import axios, { type AxiosInstance, type AxiosResponse } from 'axios';
import { authStorage } from '../lib/authStorage';

const BASE_URL = import.meta.env.VITE_API_URL ?? 'https://localhost:7229';

export const apiClient: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// ─── Request: attach JWT ──────────────────────────────────────────────────────
apiClient.interceptors.request.use((config) => {
  const token = authStorage.getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ─── Response: handle 401 ─────────────────────────────────────────────────────
apiClient.interceptors.response.use(
  (response: AxiosResponse) => response,
  (error) => {
    if (error.response?.status === 401) {
      authStorage.clear();
      window.location.href = '/login';
    }
    return Promise.reject(error);
  },
);