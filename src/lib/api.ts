import axios from "axios";
import { API_URL } from "./utils";

const api = axios.create({ baseURL: `${API_URL}/api`, withCredentials: true });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (r) => r,
  (error) => {
    const isAuthCall = /\/auth\/(login|register|otp)/.test(error.config?.url || "");
    if (error.response?.status === 401 && !isAuthCall && localStorage.getItem("token")) {
      localStorage.removeItem("token");
      window.dispatchEvent(new Event("geeggle:logout"));
    }
    return Promise.reject(error);
  }
);

export const errMsg = (e: any, fallback = "Something went wrong") => e?.response?.data?.message || e?.message || fallback;
export default api;
