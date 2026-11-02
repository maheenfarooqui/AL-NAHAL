import api from "../axios";

export const contactUs = async (customer) => {
  const response = await api.post("/contact", customer);
  return response.data;
};