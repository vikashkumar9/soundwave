const express = require("express");
const router = express.Router();
const multer = require("multer");
const musicMiddleware = require("../middleware/music.middleware");

const musiccontroller = require("../controlller/music.controller");
const upload = multer({
  storage: multer.memoryStorage(),
});
router.post(
  "/music",
  musicMiddleware,
  upload.single("uri"),
  musiccontroller.createMusic,
);

router.get("/music", musicMiddleware, musiccontroller.getMusic);
router.get("/music/:id", musicMiddleware, musiccontroller.getsingleMusic);

router.get("/allmusic", musiccontroller.getallMusic);
module.exports = router;
