// routes/userRoutes.js
import express from "express";
import {
  getAllUsers,
  getUserById,
} from "../controllers/userController.js";

import { authMiddleware } from "../middlewares/authMiddleware.js";
import { roleMiddleware } from "../middlewares/roleMiddleware.js";

const userRouter = express.Router();

// GET all users (only admin)
userRouter.get(
  "/",
  authMiddleware,
  roleMiddleware("admin"),
  getAllUsers
);

// GET user by ID (admin, manager, member can view)
userRouter.get(
  "/:id",
  authMiddleware,
  getUserById
);



export default userRouter;
