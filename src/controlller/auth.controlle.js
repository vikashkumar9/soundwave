const userModle = require("../modles/user.modle");
const fileUpload = require("../config/imagekit");

const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const userregistration = async (req, res) => {
  try {
    const { username, email, password, role = "user" } = req.body;

    const isuserAlreadyExist = await userModle.findOne({
      $or: [{ username }, { email }],
    });

    if (isuserAlreadyExist) {
      return res.status(409).json({
        message: "User already exists",
      });
    }

    const hash = await bcrypt.hash(password, 10);

    let imageUrl = "";

    if (req.file) {
      const result = await fileUpload.upload({
        file: req.file.buffer.toString("base64"),
        fileName: req.file.originalname,
        folder: "users",
      });

      imageUrl = result.url;
    }

    const userData = await userModle.create({
      image: imageUrl,
      username,
      email,
      password: hash,
      role,
    });

    const token = jwt.sign(
      {
        id: userData._id,
        role: userData.role,
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    );

    res.cookie("token", token, {
      httpOnly: true,
      secure: true,
      sameSite: "None",
    });

    res.status(200).json({
      message: "Registration Successfully",
      user: {
        username: userData.username,
        email: userData.email,
        role: userData.role,
        image: userData.image,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      message: "Something went wrong",
    });
  }
};

const userlogin = async (req, res) => {
  const { username, email, password } = req.body;

  const user = await userModle.findOne({
    $or: [{ username }, { email }],
  });
  if (!user) {
    return res.status(401).json({
      message: "Invalid credentials",
    });
  }

  const ispassword = await bcrypt.compare(password, user.password);
  if (!ispassword) {
    return res.status(401).json({
      message: "Invalid credentials",
    });
  }

  const token = jwt.sign(
    {
      id: user._id,
      role: user.role,
    },
    process.env.JWT_SECRET,
  );
  res.cookie("token", token, {
    httpOnly: true,
    secure: true,
    sameSite: "None",
  });
  res.status(200).json({
    message: "Login Successfully",
    user: {
      username: user.username,
      email: user.email,
      role: user.role,
      image: user.image,
    },
  });
};
// controllers/auth.controller.js

const logoutUser = (req, res) => {
  res.clearCookie("token");

  return res.status(200).json({
    message: "Logout successful",
  });
};

module.exports = { userregistration, userlogin, logoutUser };
