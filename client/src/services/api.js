import axios from "axios";

const API = axios.create({ baseURL: import.meta.env.VITE_API_URL });

API.interceptors.request.use((cfg) => {
  const t = localStorage.getItem("token");
  if (t) cfg.headers.Authorization = `Bearer ${t}`;
  return cfg;
});

export const loginUser = (d) => API.post("/api/auth/login", d);
export const registerUser = (d) => API.post("/api/auth/register", d);
export const updateProfile = (d) => API.put("/api/auth/me", d);
export const predictCrop = (d) => API.post("/api/predict", d);
export const getHistory = () => API.get("/api/history");