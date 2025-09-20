import express from "express";
import { getAllUsers } from "../Controllers/adminController.js";
import { protect, adminOnly } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/users", protect, adminOnly, getAllUsers);

export default router;
