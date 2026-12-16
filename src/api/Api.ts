import axios from "axios";
import { BACKEND_URL } from "../shared/typings/ConfigEnvironment";
import { ApiError } from "./ApiError";
import { getToken } from "../auth/AuthToken";

export const api = axios.create({
  baseURL: BACKEND_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = getToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,

  (error: unknown) => {
    if (axios.isAxiosError(error) && !axios.isCancel(error)) {
      return Promise.reject(new ApiError(error));
    }

    return Promise.reject(error);
  },
);
