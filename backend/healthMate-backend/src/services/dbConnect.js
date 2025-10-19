import mongoose from "mongoose";

const dbConnect = () => {
  // console.log("mongo uri", process.env.MONGO_URI);
  mongoose
    .connect(process.env.MONGO_URI)
    .then(() => {
      console.log("MongoDB connected");
    })
    .catch((err) => console.error("MongoDB connection error:", err));
};

export default dbConnect;
