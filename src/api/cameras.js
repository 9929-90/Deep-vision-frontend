import api from "./client";
export const getCameras    = ()         => api.get("/cameras").then(r => r.data);
export const getCamera     = id         => api.get(`/cameras/${id}`).then(r => r.data);
export const createCamera  = body       => api.post("/cameras", body).then(r => r.data);
export const updateCamera  = (id, body) => api.patch(`/cameras/${id}`, body).then(r => r.data);
export const deleteCamera  = id         => api.delete(`/cameras/${id}`);
export const startStream   = id         => api.post(`/cameras/${id}/start`).then(r => r.data);
export const stopStream    = id         => api.post(`/cameras/${id}/stop`).then(r => r.data);
export const getStats      = id         => api.get(`/cameras/${id}/stats`).then(r => r.data);
