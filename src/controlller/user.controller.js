const userModle = require("../modles/user.modle");
const jwt = require("jsonwebtoken");

const getuser = async (req, res) => {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      message: "unauthorize",
    });
  }

  const decode = jwt.verify(token, process.env.JWT_SECRET);

  const user = await userModle.findOne({ _id: decode.id });

  if (!user) {
    return res.json({
      message: "No user present",
    });
  }

  res.status(200).json({
    message: "user",
    user,
  });
};
module.exports = { getuser };
