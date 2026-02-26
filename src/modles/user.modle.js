const mongoose = require("mongoose");
const { type } = require("os");

const userSchema = new mongoose.Schema({
  image: String,
  username: {
    type: String,
    required: true,
    unque: true,
  },
  email: {
    type: String,
    required: true,
    unque: true,
  },
  password: {
    type: String,
    required: true,
    unque: true,
  },
  role: {
    type: String,
    enum: ["user", "artist"],
    default: "user",
  },
});

const userModle = mongoose.model("user", userSchema);
module.exports = userModle;
