// const mongoose = require("mongoose
// ");
import mongoose from "mongoose"
const UserSchema = mongoose.Schema({
  name: String,
  email: String,
  password: String,
});
const user = mongoose.model("HealthMateUser", UserSchema);

// module.exports = user;
export default user
