import mongoose from "mongoose";

const jobSchema = new mongoose.Schema(
  {
    title: String,
    description: String,
    company: { type: mongoose.Schema.Types.ObjectId, ref: "Company" },
    qualification: String,
    openDate: Date,
    closeDate: Date,
  },
  { timestamps: true }
);

export default mongoose.model("Job", jobSchema);
