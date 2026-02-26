const jwt = require("jsonwebtoken");

async function musicMiddleware(req, res, next) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      message: "unauthorize",
    });
  }

  const decode = jwt.verify(token, process.env.JWT_SECRET);

  if (decode.role != "artist") {
    return res.status(401).json({
      message: "unauthorize",
    });
  }
  req.user = decode;

  next();
}
module.exports = musicMiddleware;
