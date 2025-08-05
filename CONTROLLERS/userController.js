const asyncHandler = require("express-async-handler");
const User = require("../MODELS/User");

// ! register user
exports.registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    res.status(400);
    throw new Error("name ,email and password are required feilds");
  }

  const userExist = await User.findOne({ email });
  if (userExist) {
    res.status(400);
    throw new Error("User already exist");
  }

  const user = await User.create({
    name,
    email,
    password,
  });

  res.status(201).json({
    status: "ok",
    message: "user registerd succesfully",
    user: {
      name: user.name,
      email: user.email,
    },
  });
});

// ! login user
exports.loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    res.status(400);
    throw new Error("email and password are required for login");
  }

  const user = await User.findOne({ email });
  if (!user) {
    res.status(404);
    throw new Error("User not found");
  }

  const isMatch = await user.matchPassword(password);
  if (!isMatch) {
    res.status(403);
    throw new Error("Password Is Mismatch");
  }

  const token = user.generateToken();
  res.status(200).json({
    status: "ok",
    message: "user logined succesfully",
    token,
  });
});

//  get all users
exports.getAllUser = asyncHandler(async (req, res) => {
  const user = await User.find();
  res.status(200).json({
    status: "ok",
    message: "all user fetched succesfully",
    user,
  });
});

//  get single user
exports.getAUser = asyncHandler(async (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "single user fetched succesfully",
  });
});
exports.updateUser = asyncHandler(async (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "user updated succesfully",
  });
});
exports.deleteUser = asyncHandler(async (req, res) => {
  res.status(200).json({
    status: "ok",
    message: "user deleted succesfully",
  });
});
