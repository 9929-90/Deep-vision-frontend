import api from "./client";
export const getEvents    = (id, params) => api.get(`/events/${id}`, { params }).then(r => r.data);
export const ackEvent     = (cid, eid)   => api.post(`/events/${cid}/${eid}/acknowledge`).then(r => r.data);
export const getAlerts    = (id, params) => api.get(`/alerts/${id}`, { params }).then(r => r.data);
export const testAlert    = body         => api.post("/alerts/test", body).then(r => r.data);
