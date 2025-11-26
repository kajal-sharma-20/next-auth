import mongoose from "mongoose"

const userSchema = new mongoose.Schema({
  fname: String,
  lname: String,
  email: String,
  password: String, // hashed password
})

export default mongoose.models.User || mongoose.model("User", userSchema);
