// import dotenv from "dotenv";
// import app from "./src/app.js";
// import connectDb from "./src/db/db.js";

// dotenv.config();
// connectDb();

// const port = process.env.PORT || 3000;

// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`);
// });



import dotenv from "dotenv";
import app from "./src/app.js";
import connectDb from "./src/db/db.js";

dotenv.config();

let dbConnected = false;

app.use(async (req, res, next) => {
  try {
    if (!dbConnected) {
      await connectDb();
      dbConnected = true;
    }
    next();
  } catch (error) {
    console.error("Database connection failed:", error);
    res.status(500).json({
      success: false,
      message: "Database connection failed",
    });
  }
});

export default app;