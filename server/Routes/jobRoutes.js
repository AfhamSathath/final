import express from "express";
import { createJob, getJobs } from "../Controllers/jobController.js";
import { protect, companyOnly } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.get("/", getJobs);
router.post("/", protect, companyOnly, createJob);

export default router;
