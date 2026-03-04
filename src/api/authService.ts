import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8085/api';

export interface RegistrationRequest {
  credentials: {
    login: string;
    password: string;
  };
  profile: {
    name: string;
    surname: string;
    birthDate: string; 
    email: string;
  };
}

export const authService = {
  login: async (login: string, pass: string) => {
    const response = await axios.post(`${API_URL}/auth/login`, { login, password: pass });
    return response.data;
  },

  register: async (data: RegistrationRequest) => {
    const response = await axios.post(`${API_URL}/auth/register`, data);
    return response.data;
  }
};