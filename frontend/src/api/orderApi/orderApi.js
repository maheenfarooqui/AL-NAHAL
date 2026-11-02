
import api from "../axios";

export const createOrder = async (customer) => {
  const response = await api.post("/orders/create", customer);
  return response.data;
};

export const getMyOrders = async () => {
  const response = await api.get("/orders/my-orders");
  return response.data;
};

// Admin: Fetch all orders
export const getAllOrders = async () => {
  const response = await api.get("/orders/admin/all");
  return response.data;
};

// Admin: Update order status
export const updateOrderStatus = async (orderId, status) => {
  const response = await api.patch(
    `/orders/admin/${orderId}/status`,
    { status }
  );

  return response.data;
};
