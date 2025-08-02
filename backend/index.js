import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRouter from "./routes/auth.routers.js";
import cors from "cors";
import userRouter from "./routes/user.routes.js";

dotenv.config();
const port = process.env.PORT || 8000;

const app = express();

// ✅ Middleware to parse JSON
app.use(express.json());
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));
// ✅ Routes
app.use("/api/auth", authRouter);
app.use("/api/user",userRouter)



// ✅ Connect DB first, then start server
connectDB()
  .then(() => {
    app.listen(port, () => {
      console.log(`✅ Server running on http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error("❌ DB Connection Failed:", err);
  });
