import axios from 'axios';

const baseURL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api';

export const httpClient = axios.create({ baseURL });

httpClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

function clearSession() {
  localStorage.removeItem('access_token');
  localStorage.removeItem('refresh_token');
}

// Dedupe concurrent 401s so a burst of requests only triggers one refresh call.
let refreshPromise = null;

httpClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const { config, response } = error;

    // Only handle 401s, and never for the login call itself (wrong
    // credentials there is a normal error, not an expired-token situation).
    if (response?.status !== 401 || config._retry || config.url?.includes('/auth/login/')) {
      return Promise.reject(error);
    }

    const refresh = localStorage.getItem('refresh_token');
    if (!refresh) {
      clearSession();
      window.location.assign('/login');
      return Promise.reject(error);
    }

    config._retry = true;

    try {
      if (!refreshPromise) {
        // Plain axios (not httpClient) so this call skips both interceptors
        // above and can't recurse into itself.
        refreshPromise = axios
          .post(`${baseURL}/auth/refresh/`, { refresh })
          .then((res) => res.data)
          .finally(() => { refreshPromise = null; });
      }
      const { access } = await refreshPromise;
      localStorage.setItem('access_token', access);
      config.headers.Authorization = `Bearer ${access}`;
      return httpClient(config);
    } catch (refreshError) {
      clearSession();
      window.location.assign('/login');
      return Promise.reject(refreshError);
    }
  }
);
