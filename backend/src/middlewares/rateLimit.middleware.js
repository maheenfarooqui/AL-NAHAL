import rateLimit, { ipKeyGenerator } from "express-rate-limit";

// Note: on Vercel each serverless instance keeps its own in-memory counter,
// so limits are per instance. Still stops simple brute-force / spam scripts.
const makeLimiter = (windowMinutes, limit, message, keyGenerator) =>
  rateLimit({
    windowMs: windowMinutes * 60 * 1000,
    limit,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    message: { message },
    ...(keyGenerator && { keyGenerator }),
  });

// Login: 10 tries per 15 minutes per ACCOUNT (email/username), so changing
// IP address does not help an attacker guess one account's password.
export const loginLimiter = makeLimiter(
  15,
  10,
  "Too many login attempts. Please try again after 15 minutes.",
  (req) => {
    const id = req.body?.email || req.body?.username;
    return typeof id === "string" && id.trim()
      ? `login:${id.trim().toLowerCase()}`
      : `login-ip:${ipKeyGenerator(req.ip)}`;
  },
);

// Signup: 10 per 15 minutes per IP
export const registerLimiter = makeLimiter(
  15,
  10,
  "Too many attempts. Please try again after 15 minutes.",
);

// Placing orders: 10 per hour per IP (stops fake orders draining stock)
export const orderLimiter = makeLimiter(
  60,
  10,
  "Too many orders from this network. Please try again later.",
);

// Contact form: 5 per 15 minutes per IP
export const contactLimiter = makeLimiter(
  15,
  5,
  "Too many messages. Please try again after 15 minutes.",
);
