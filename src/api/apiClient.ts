import axios from 'axios';
import { tokenService } from './tokenService';

const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:8085/api'
const apiClient = axios.create({
  baseURL: baseURL, 
});

apiClient.interceptors.request.use((config) => {
  const token = tokenService.getAccessToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response, 
  async (error) => {
    const originalRequest = error.config;
    
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true; 
      const storedRefreshToken = tokenService.getRefreshToken();
      if (storedRefreshToken) {
        try {
          
          const response = await axios.post(baseURL + '/auth/refresh', {
            refreshToken: storedRefreshToken 
          });
          const { accessToken, refreshToken: newRefreshToken } = response.data;
          tokenService.saveTokens(accessToken, newRefreshToken);
          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
          return apiClient(originalRequest);
        } catch (refreshError) {
          tokenService.removeTokens();
          window.location.href = '/auth'; 
          return Promise.reject(refreshError);
        }
      }
    }

    return Promise.reject(error);
  }
);

export default apiClient;