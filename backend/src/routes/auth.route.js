import express from "express";
import passport from "passport";
import {
  registerUser,
  loginUser,
  logoutUser,
  currentUser,
  sessionUser,
  googleAuthCallback
} from "../controllers/auth.controller.js";

import { verifyToken, optionalAuth } from "../middlewares/auth.middleware.js";
import { loginLimiter, registerLimiter } from "../middlewares/rateLimit.middleware.js";

const router = express.Router();

router.post("/register", registerLimiter, registerUser);
router.post("/login", loginLimiter, loginUser);
router.post("/logout", logoutUser);
router.get("/me", verifyToken, currentUser);
router.get("/session", optionalAuth, sessionUser);
router.get(
  "/google",
  passport.authenticate("google", {
    scope: ["profile", "email"],
  })
);

router.get(
  "/google/callback",
  passport.authenticate("google", {
    session: false,
    failureRedirect: `${(process.env.FRONTEND_URL || "http://localhost:5173").replace(/\/$/, "")}/auth`,
  }),
  googleAuthCallback
);

export default router;
