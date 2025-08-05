const app = require("./app");
const dotenv = require("dotenv");
dotenv.config({ path: "./config.env" });
const connectionDB = require("./CONFIG/connectionDB");

const PORT = process.env.PORT || 8002;

const startDB = async () => {
  await connectionDB();
  app.listen(PORT, console.log(`SERVER IS RUNNING IN ${PORT}`));
};

startDB();
