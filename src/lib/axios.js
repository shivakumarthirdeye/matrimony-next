import axios from "axios";
import { API_ORIGIN } from "@/lib/apiConfig";

const axiosInstance = axios.create({
  baseURL: `${API_ORIGIN}/api/v1`,
  withCredentials: true,
});

/// vercel

export default axiosInstance;