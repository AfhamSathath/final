import mongoose from "mongoose";

const courseSchema = new mongoose.Schema(
  {
    name: String,
    description: String,
    institution: { type: mongoose.Schema.Types.ObjectId, ref: "Company" },
    qualification: String,
    duration: String,
  },
  { timestamps: true }
);

export default mongoose.model("Course", courseSchema);
