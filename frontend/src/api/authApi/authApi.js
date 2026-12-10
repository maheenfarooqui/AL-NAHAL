
import api from "../axios"

// Signup
export const registerUser = async (userData) => {
  const response = await api.post("/auth/register", userData);
  return response.data;
};

// Login
export const loginUser = async (userData) => {
  const response = await api.post("/auth/login", userData);
  return response.data;
};

// Logout
export const logoutUser = async () => {
  const response = await api.post("/auth/logout");
  return response.data;
};

// Get current logged-in user
export const getCurrentUser = async () => {
  const response = await api.get("/auth/me");
  return response.data;
};
// Google Login
export const googleLogin = () => {
  // Must be a full page redirect to the backend (same base URL as axios).
  const apiUrl = (import.meta.env.VITE_API_URL || "/api").replace(/\/$/, "");
  window.location.href = `${apiUrl}/auth/google`;
};