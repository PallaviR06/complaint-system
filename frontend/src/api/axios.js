import axios from "axios";

const baseURL = process.env.REACT_APP_API_URL || "http://localhost:4000";

const api = axios.create({ baseURL });

api.interceptors.request.use((config) => {
  try {
    const stored = localStorage.getItem("user");
    const user = stored ? JSON.parse(stored) : null;
    if (user?.access_token) {
      config.headers.Authorization = `Bearer ${user.access_token}`;
    }
  } catch (_) {
    // localStorage payload corrupted; clear it so the next 401 redirect cleans up
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      localStorage.removeItem("user");
      if (window.location.pathname !== "/login") {
        window.location.assign("/login");
      }
    }
    return Promise.reject(error);
  }
);

export default api;
