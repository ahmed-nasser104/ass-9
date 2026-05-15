import { mongoose, Schema } from "mongoose";
const users = new mongoose.Schema({
  name: {
    type: String,
  },
  email: {
    type: String,
    unique: true,
  },
  password: {
    type: String,
  },
  phone: {
    type: String,
  },
  age: {
    type: Number,
    min: 18,
    max: 60,
  },
});

export const userModel = mongoose.model("user", users);
