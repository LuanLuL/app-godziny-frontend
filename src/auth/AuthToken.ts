import { clearApiCache } from "../api/ApiCache";

let token: string | null = null;

export const setToken = (newToken: string): void => {
  if (token !== newToken) {
    clearApiCache();
  }
  token = newToken;
};

export const getToken = (): string | null => {
  return token;
};

export const clearToken = (): void => {
  token = null;
  clearApiCache();
};
