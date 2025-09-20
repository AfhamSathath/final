import express from "express";
import Company from "../models/Company.js";
import { protect, companyOnly } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/", protect, companyOnly, async (req, res) => {
  const company = await Company.create({ ...req.body, owner: req.user._id });
  res.status(201).json(company);
});

router.get("/", async (req, res) => {
  const companies = await Company.find();
  res.json(companies);
});

export default router;
