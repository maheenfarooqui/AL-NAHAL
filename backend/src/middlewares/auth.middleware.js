
import jwt from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

export function verifyToken(req, res, next) {
  const token = req.cookies?.token;

  if (!token) {
    return res.status(401).json({
      message: "Unauthorized. Please log in.",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWTSECRECT_KEY);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({
      message: "Invalid or expired token",
    });
  }
}


// Like verifyToken, but lets guests through. Sets req.user only when a valid token exists.
export function optionalAuth(req, res, next) {
  const token = req.cookies?.token;

  if (token) {
    try {
      req.user = jwt.verify(token, process.env.JWTSECRECT_KEY);
    } catch {
      req.user = undefined;
    }
  }

  next();
}

export function adminOnly(req, res, next) {
  if (req.user?.role !== "admin") {
    return res.status(403).json({
      message: "Forbidden. Admin access required.",
    });
  }

  next();
}
