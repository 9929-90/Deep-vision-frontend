import axios from "axios";
const api = axios.create({ baseURL: "/api/v1" });
export const requestOTP = email     => api.post("/auth/request-otp", { email }).then(r => r.data);
export const verifyOTP  = (email, otp) => api.post("/auth/verify-otp", { email, otp }, { withCredentials: true }).then(r => r.data);
export const logout     = ()        => api.post("/auth/logout", {}, { withCredentials: true }).then(r => r.data);
export const getMe      = ()        => api.get("/auth/me", { withCredentials: true }).then(r => r.data);
