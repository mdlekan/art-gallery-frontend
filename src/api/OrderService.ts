import axios from "axios";
import type { OrderRequest, Order } from "../types/Order";

const API_URL = "http://localhost:8080/api/orders";

export const createOrder = async (
  orderRequest: OrderRequest,
): Promise<Order> => {
  const response = await axios.post<Order>(API_URL, orderRequest);
  return response.data;
};

// Admin only - requires auth token
const getAuthHeader = () => {
  const token = localStorage.getItem("authToken");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const getAllOrders = async (): Promise<Order[]> => {
  const response = await axios.get<Order[]>(API_URL, {
    headers: getAuthHeader(),
  });
  return response.data;
};

export const updateOrderStatus = async (
  orderId: number,
  status: string,
): Promise<Order> => {
  const response = await axios.patch<Order>(
    `${API_URL}/${orderId}/status?status=${status}`,
    {},
    { headers: getAuthHeader() },
  );
  return response.data;
};
