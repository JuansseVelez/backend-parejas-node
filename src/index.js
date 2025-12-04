
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import tasksRoutes from "./routes/tasks.routes.js";
import usersRoutes from "./routes/users.routes.js";
import authRoutes from "./routes/auth.routes.js";
import { authLimiter, tasksLimiter } from "./config/rateLimiter.js";
import passport from "./config/passport.js";


dotenv.config();

const app = express();

app.use(express.json());
app.use(cors({
  origin: "*", 
}));
app.use(passport.initialize());
app.use("/auth", authLimiter, authRoutes);
app.use("/users", usersRoutes);
app.use("/tasks", tasksLimiter, tasksRoutes);

app.get("/", (req, res) => {
  res.send("API running");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
