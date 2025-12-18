import axios from "axios";

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  timeout: 10000,
});

export function attachAuthInterceptor(
  getAccessTokenSilently: (opts?: {
    authorizationParams?: { audience?: string; scope?: string };
  }) => Promise<string>
) {
  const id = apiClient.interceptors.request.use(async (config) => {
    const token = await getAccessTokenSilently();

    (config.headers as any)["Authorization"] = `Bearer ${token}`;

    return config;
  });

  return () => apiClient.interceptors.request.eject(id);
}

export default apiClient;