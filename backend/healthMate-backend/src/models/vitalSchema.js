import mongoose from "mongoose";

const vitalSchema = new mongoose.Schema({
  userId: {
    type: String,
    ref: "User",
    required: true,
  },
  bp: {
    type: String,
  },
  sugar: {
    type: String,
  },
  heartRate: {
    type: String,
  },
  temperature: {
    type: String,
  },
  weight: {
    type: String, // optional, e.g. "72 kg"
  },
  recordedAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.model("Vital", vitalSchema);