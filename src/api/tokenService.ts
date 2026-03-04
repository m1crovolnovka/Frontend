import { jwtDecode } from 'jwt-decode';

interface CustomJwtPayload {
  user_id: string;
  role: string;
  exp: number;
}

export const tokenService = {
  saveTokens: (access: string, refresh: string) => {
    localStorage.setItem('accessToken', access);
    localStorage.setItem('refreshToken', refresh);
  },

  getAccessToken: () => localStorage.getItem('accessToken'),
  getRefreshToken: () => localStorage.getItem('refreshToken'),

  removeTokens: () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
  },

  getUserData: () => {
    const token = localStorage.getItem('accessToken');
    if (!token) return null;
    try {
      return jwtDecode<CustomJwtPayload>(token);
    } catch {
      return null;
    }
  }
};