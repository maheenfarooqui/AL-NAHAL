import express from "express";
import cookieParser from "cookie-parser";
import authRoute from "./routes/auth.route.js";
import productRoute from "./routes/product.route.js";
import cartRoute from "./routes/cart.route.js";
import orderRoute from "./routes/order.route.js";
import postRoute from "./routes/post.route.js";
import contactRoute from "./routes/contact.route.js";
import passport from "./config/passport.js";
import cors from "cors";
import mongoose from "mongoose";
import connectDb from "./db/db.js";
import helmet from "helmet";

const app = express();
// Vercel sits behind a proxy (needed for secure cookies / correct protocol).
app.set("trust proxy", 1);
app.use(helmet());

// CORS first, so even error responses (e.g. DB down) carry CORS headers.
app.use(
  cors({
    origin: [
      "https://al-nahal.vercel.app",
      "http://localhost:5173",
      process.env.FRONTEND_URL,
    ].filter(Boolean),
    credentials: true,
  }),
);
let dbConnected = false;

app.use(async (req, res, next) => {
  try {
    if (mongoose.connection.readyState !== 1) {
      await connectDb();
    }

    dbConnected = true;
    next();
  } catch (error) {
    console.error("Database connection failed:", error);

    res.status(500).json({
      success: false,
      message: "Database connection failed",
    });
  }
});



app.use(express.json());
app.use(cookieParser());
app.use(passport.initialize());


app.use("/api/auth", authRoute);
app.use("/api/product", productRoute);
app.use("/api/cart", cartRoute);
app.use("/api/orders", orderRoute);
app.use("/api/contact", contactRoute);
app.use("/api/posts", postRoute);

// Error handler: bad uploads (multer), broken JSON, etc.
// Returns a clean JSON message instead of Express's HTML error page / stack trace.
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  if (err.name === "MulterError") {
    const message =
      err.code === "LIMIT_FILE_SIZE" ? "Image must be 5 MB or smaller." : err.message;
    return res.status(400).json({ message });
  }

  if (err.message === "Only image files are allowed") {
    return res.status(400).json({ message: err.message });
  }

  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON body." });
  }

  console.error("Unhandled error:", err);
  return res.status(500).json({ message: "Internal server error" });
});

export default app;
