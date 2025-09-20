import express from "express";
import { createCourse, getCourses } from "../Controllers/courseController.js";
import { protect, companyOnly } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", getCourses);
router.post("/", protect, companyOnly, createCourse);

export default router;
