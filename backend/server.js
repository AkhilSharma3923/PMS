import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import cookieParser from "cookie-parser";
import connectDB from './config/database.js';
import connectCloudinary from './config/cloudinary.js';
import authRouter from './routes/authRoutes.js';
import userRouter from './routes/userRoutes.js';
import workspaceRouter from './routes/workspaceRoutes.js';
import projectRouter from './routes/projectsRoutes.js';
import taskRouter from './routes/taskRoutes.js';
import commentRoutes from "./routes/commentRoutes.js";


const app = express();

// Connect to DB & Cloudinary
await connectDB();
// await connectCloudinary();

// Middlewares
app.use(cors({
  origin: [process.env.FRONTEND_URL],
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());



app.use("/api/v1/auth", authRouter);
app.use("/api/v1/users", userRouter);
app.use("/api/v1/workspace", workspaceRouter);
app.use("/api/v1/projects", projectRouter);
app.use("/api/v1/tasks", taskRouter);
app.use("/api/v1/comments", commentRoutes);

// Base route
app.get('/', (req, res) => {
  res.send('Welcome to the BlogGratestack API! 🚀');
});


// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🔥 Server running on port ${PORT}`);
});