import mongoose from "mongoose";

const leadSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    message: { type: String, required: true, trim: true },
    projectName: { type: String, default: "", trim: true },
  },
  { timestamps: true }
);

const leadModel = mongoose.model("Lead", leadSchema);
export default leadModel;
