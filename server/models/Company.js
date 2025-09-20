import mongoose from "mongoose";

const companySchema = new mongoose.Schema(
  {
    name: String,
    address: String,
    email: String,
    contactNumber: String,
    regNumber: String,
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

export default mongoose.model("Company", companySchema);
