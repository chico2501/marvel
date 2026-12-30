import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
  withCredentials: true,
});

const ROUTES_WITHOUT_RETRY = ['/auth/login', '/auth/refresh'];

let accessToken = null;
let refreshPromise = null;

let onSessionExpired = null;

export function setAccessToken(token) {
  accessToken = token;
}

export function setOnSessionExpired(callback) {
  onSessionExpired = callback;
}

async function requestRefresh() {
  const { data } = await api.post('/auth/refresh');
  setAccessToken(data.accessToken);

  return data.user;
}

function requestRefreshWithLock() {
  if (navigator.locks) {
    return navigator.locks.request('auth-refresh', requestRefresh);
  }

  return requestRefresh();
}

export function refreshSession() {
  if (!refreshPromise) {
    refreshPromise = requestRefreshWithLock().finally(() => {
      refreshPromise = null;
    });
  }

  return refreshPromise;
}

api.interceptors.request.use((config) => {
  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const { config, response } = error;

    const shouldRefresh =
      response?.status === 401 &&
      !config.alreadyRetried &&
      !ROUTES_WITHOUT_RETRY.includes(config.url);

    if (!shouldRefresh) {
      throw error;
    }

    try {
      await refreshSession();
    } catch (refreshError) {
      if (refreshError.response?.status === 401) {
        setAccessToken(null);
        onSessionExpired?.();
      }
      throw refreshError;
    }

    return api({ ...config, alreadyRetried: true });
  }
);

export default api;
