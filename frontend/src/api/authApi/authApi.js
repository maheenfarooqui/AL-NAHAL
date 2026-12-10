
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

// Get current logged-in user. Throws when nobody is logged in.
// Uses /auth/session, which answers 200 with user = null for guests, so
// visitors do not get a 401 error in the browser console on every page.
export const getCurrentUser = async () => {
  const response = await api.get("/auth/session");
  if (!response.data?.user) {
    throw new Error("Not logged in");
  }
  return response.data;
};
// Google Login
export const googleLogin = () => {
  // Must be a full page redirect to the backend (same base URL as axios).
  const apiUrl = (import.meta.env.VITE_API_URL || "/api").replace(/\/$/, "");
  window.location.href = `${apiUrl}/auth/google`;
};