const cookieParser = require("cookie-parser");
const express = require("express");
const cors = require("cors");

const authroutes = require("./routes/auth.routes");
const musicrouter = require("./routes/music.routes");
const userrouter = require("./routes/user.routes");
// const userrouter = requir("./router/user.router");
const app = express();

app.use(
  cors({
    origin: "https://gleeful-nougat-c00047.netlify.app",
    credentials: true,
  }),
);
app.use(express.json());
app.use(cookieParser());

app.use("/api/auth", authroutes);
app.use("/api", musicrouter);
app.use("/api", userrouter);

module.exports = app;
