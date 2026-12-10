
import express from "express";
import {
  createOrder,
  getMyOrders,
  getAllOrders,
  updateOrderStatus,
} from "../controllers/order.controller.js";

import {
  verifyToken,
  optionalAuth,
  adminOnly,
} from "../middlewares/auth.middleware.js";
import { orderLimiter } from "../middlewares/rateLimit.middleware.js";

const router = express.Router();

// Customer routes
// Anyone can place an order (guest or logged in); tracking needs login.
router.post("/create", orderLimiter, optionalAuth, createOrder);
router.get("/my-orders", verifyToken, getMyOrders);

// Admin routes
router.get("/admin/all", verifyToken, adminOnly, getAllOrders);
router.patch(
  "/admin/:id/status",
  verifyToken,
  adminOnly,
  updateOrderStatus
);

export default router;
