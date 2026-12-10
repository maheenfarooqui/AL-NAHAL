import express from "express";
import { createContact } from "../controllers/contact.controller.js";
import { optionalAuth } from "../middlewares/auth.middleware.js";
import { contactLimiter } from "../middlewares/rateLimit.middleware.js";

const router = express.Router();

// Login optional: a valid token attaches the user, guests (or expired tokens) are still allowed.
router.post("/", contactLimiter, optionalAuth, createContact);

export default router;
