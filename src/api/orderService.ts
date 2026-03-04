import apiClient from './apiClient';

export interface OrderItemRequest {
  itemId: string;
  quantity: number;
}

export interface OrderRequest {
  userId: string;
  items: OrderItemRequest[];
}

export interface OrderUpdateRequest {
  items: OrderItemRequest[];
  status: 'CREATED' | 'PROCESSING' | 'COMPLETED' | 'CANCELED';
}

export const orderService = {
  createOrder: async (orderData: any) => {
    const response = await apiClient.post('/orders', orderData);
    return response.data;
  },

  getUserOrders: async (userId: string, page: number = 0, size: number = 10) => {
    const response = await apiClient.get(`/orders/user/${userId}`, {
      params: { page, size }
    });
    return response.data; 
  },

  getOrderById: async (id: string) => {
    const response = await apiClient.get(`/orders/${id}`);
    return response.data;
  },

  updateOrder: async (id: string, data: OrderUpdateRequest) => {
    const response = await apiClient.put(`/orders/${id}`, data);
    return response.data;
  },

  deleteOrder: async (id: string) => {
    await apiClient.delete(`/orders/${id}`);
  }
};