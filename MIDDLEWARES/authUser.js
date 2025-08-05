const asyncHandler = require("express-async-handler");
const jwt = require("jsonwebtoken");
const User = require("../MODELS/User");

const authUser = asyncHandler(async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401);
    throw new Error("Token Not Provided");
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.SECRET_ACCESS_KEY);
    const user = await User.findById(decoded.user_id).select("-password");
    if (!user) {
      res.status(404);
      throw new Error("User Not Found");
    }

    req.user = user;

    next();
  } catch (err) {
    res.status(401);
    throw new Error("Invalid or Expired Token");
  }
});

module.exports = authUser;
