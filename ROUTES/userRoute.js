const express = require("express");
const userControllers = require("../CONTROLLERS/userController");
const authUser = require("../MIDDLEWARES/authUser");
const userRouter = express.Router();

userRouter.route("/register").post(userControllers.registerUser);
userRouter.route("/login").post(userControllers.loginUser);
userRouter.route("/").get(authUser, userControllers.getAllUser);

userRouter
  .route("/:id")
  .get(userControllers.getAUser)
  .patch(userControllers.updateUser)
  .delete(userControllers.deleteUser);

module.exports = userRouter;
