const express = require("express");
const router = express.Router();

const userController = require("../controlller/user.controller");

router.get("/user", userController.getuser);
module.exports = router;
