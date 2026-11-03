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


const app = express();

app.use(
  cors({
    origin: [
      "https://al-nahal.vercel.app",
      "http://localhost:5173",
    ],
    credentials: true,
  }),
);


app.use(express.json());
app.use(cookieParser());
app.use(passport.initialize());


app.use("/api/auth", authRoute);
app.use("/api/product", productRoute);
app.use("/api/cart", cartRoute);
app.use("/api/orders", orderRoute);
app.use("/api/contact", contactRoute);
app.use("/api/posts", postRoute)

export default app;
