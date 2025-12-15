import axios from "axios";
const base = import.meta.env.VITE_API_BASE_URL || "http://localhost:36797";
const api = axios.create({ baseURL: `${base}/api`, timeout: 15000 });
api.interceptors.request.use(config => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
export default api;
