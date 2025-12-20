import axios, { InternalAxiosRequestConfig } from "axios";

export const apiClient = axios.create({
  baseURL:
    process.env.NEXT_PUBLIC_API_URL ||
    "https://pierre-unheady-kanesha.ngrok-free.dev",
  headers: {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "ngrok-skip-browser-warning": "true", // for ngrok
  },
});

// Add token to requests if it exists, EXCEPT for login/signup
apiClient.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  // No need token to login/signup requests
  const isAuthRequest =
    config.url?.includes("/users/login") ||
    (config.url?.includes("/users/") && config.method === "post"); // Signup

  if (!isAuthRequest && typeof window !== "undefined") {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});
