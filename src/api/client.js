import axios from "axios";

const api = axios.create({ baseURL: "/api/v1", headers: { "Content-Type": "application/json" } });

api.interceptors.response.use(
  r => r,
  err => { console.error("API error", err.response?.data); return Promise.reject(err); }
);

export default api;
