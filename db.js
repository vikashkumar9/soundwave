require("dotenv").config();

const mongoose = require("mongoose");

mongoose
  .connect(process.env.mongo_url)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));
