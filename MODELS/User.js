const mongoose = require("mongoose");
const validator = require("validator");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const userSchema = mongoose.Schema(
  {
    name: {
      type: String,
      maxLength: [50, `Can't Exceed 50 Letters`],
      minLength: [3, "Mininnum 3 Letters Required"],
      required: [true, "Name Is Required"],
    },
    email: {
      type: String,
      required: [true, "Email Is Required"],
      unique: true,
      validate: {
        validator: validator.isEmail,
        message: "Invalid Email Format",
      },
    },
    password: {
      type: String,
      required: [true, "Password Is Required"],
    },
  },
  { timestamps: true }
);

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.matchPassword = async function (enterdPassword) {
  return bcrypt.compare(enterdPassword, this.password);
};

userSchema.methods.generateToken = function () {
  return jwt.sign(
    {
      user_id: this._id,
      name: this.name,
      email: this.email,
    },
    process.env.SECRET_ACCESS_KEY,
    {
      expiresIn: "1d",
    }
  );
};
const User = mongoose.model("User", userSchema);
module.exports = User;
