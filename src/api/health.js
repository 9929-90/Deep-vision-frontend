import axios from "axios";
export const getHealth = () => axios.get("/health").then(r => r.data);
