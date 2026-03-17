import api from "./client";
export const getLatest    = id           => api.get(`/detect/${id}/latest`).then(r => r.data);
export const getHistory   = (id, params) => api.get(`/detect/${id}/history`, { params }).then(r => r.data);
export const getAnalytics = (id, hours)  => api.get(`/detect/${id}/analytics`, { params: { hours } }).then(r => r.data);
