const express = require("express");
const mongoose = require("mongoose");

const connectionDB = async () => {
  try {
    const DB = process.env.DATABASE.replace(
      "<db_password>",
      process.env.PASSWORD
    );
    await mongoose.connect(DB);
    console.log("DATABASE CONNECTION SCCESSFULL 😍😍");
  } catch (err) {
    console.log("DATABASE CONNECTION FAILED 😔😔");
  }
};

module.exports = connectionDB;
