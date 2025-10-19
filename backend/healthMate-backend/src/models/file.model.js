import mongoose from "mongoose";

const fileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  fileUrl: String,
  fileName: String,
  fileType: String,
  fileUrl: { type: String, required: true }, 
  cloudinaryId: { type: String, required: true },
  uploadedAt: { type: Date, default: Date.now },
});

export default mongoose.model("file", fileSchema);
