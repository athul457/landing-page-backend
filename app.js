const express = require("express");
const app = express();
const morgan = require("morgan");
const errorHandler = require("./MIDDLEWARES/errorHandler");
const userRouter = require("./ROUTES/userRoute");
const cors = require("cors");
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);
app.use(morgan("dev"));
app.use(express.json());

app.use("/api/v1/users", userRouter);

// ! errorHandler
app.use(errorHandler);
module.exports = app;
