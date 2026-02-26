const fileUpload = require("../config/imagekit");
const musicModle = require("../modles/music.model");
const jwt = require("jsonwebtoken");

const createMusic = async (req, res) => {
  const result = await fileUpload.upload({
    file: req.file.buffer.toString("base64"),
    fileName: req.file.originalname,
    folder: "music",
  });

  const musicData = await musicModle.create({
    uri: result.url,
    title: req.body.title,
    artist: req.user.id,
  });
  res.status(200).json({
    message: "music is created successsfully",
    musicData,
  });
};
const getMusic = async (req, res) => {
  const musicList = await musicModle
    .find({ artist: req.user.id })
    .populate("artist");

  if (musicList.length === 0) {
    return res.json({
      message: "No songs present",
      music: [],
    });
  }

  res.status(200).json({
    message: "Music playlist",
    music: musicList,
  });
  {
  }
};

const getsingleMusic = async (req, res) => {
  try {
    const music = await musicModle.findById(req.params.id).populate("artist");

    if (!music) {
      return res.status(404).json({
        message: "Music not found",
        music: null,
      });
    }

    res.status(200).json({
      message: "Music fetched successfully",
      music,
    });
  } catch (error) {
    res.status(500).json({
      message: "Server Error",
      error: error.message,
    });
  }
};

const getallMusic = async (req, res) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      message: "unauthorize",
    });
  }

  try {
    jwt.verify(token, process.env.JWT_SECRET);
  } catch {
    return res.status(401).json({
      message: "unauthorize",
    });
  }
  const data = await musicModle.find().populate("artist");

  res.status(200).json({
    message: "music list",
    data,
  });
};

module.exports = { createMusic, getMusic, getallMusic, getsingleMusic };
