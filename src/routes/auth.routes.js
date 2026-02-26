const express = require("express");
const router = express.Router();
const multer = require("multer");
const upload = multer({
  storage: multer.memoryStorage(),
});
const authController = require("../controlller/auth.controlle");
router.post(
  "/register",
  upload.single("image"),
  authController.userregistration,
);
router.post("/login", authController.userlogin);
router.post("/logout", authController.logoutUser);

module.exports = router;
