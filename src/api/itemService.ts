import apiClient from './apiClient';

export interface ItemResponseDto {
  id: string;
  name: string;
  price: number;
  photoUrl: string;
}
export interface ItemRequestDto {
  name: string;
  price: number;
  photoUrl: string;
}

export interface PageResponse<T> {
  content: T[];
  totalPages: number;
  totalElements: number;
  number: number; 
}

export const itemService = {
  getAll: async (page: number, size: number, sort: string) => {
    const response = await apiClient.get<PageResponse<ItemResponseDto>>('/items', {
      params: { page, size, sort }
    });
    return response.data;
  },
  getById: async (id: string) => {
    const response = await apiClient.get<ItemResponseDto>(`/items/${id}`);
    return response.data;
  },

  create: async (dto: ItemRequestDto) => {
    const response = await apiClient.post<ItemResponseDto>('/items', dto);
    return response.data;
  },

  update: async (id: string, dto: ItemRequestDto) => {
    const response = await apiClient.put<ItemResponseDto>(`/items/${id}`, dto);
    return response.data;
  }
};