import app from "./app.js";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
dotenv.config({ path: "./config/config.env" });

//handle uncaught exceptions
process.on("uncaughtException", (err) => {
  console.log(`Error: ${err.message}`);
  Server.close(() => {
    process.exit(1);
  });
});

const port = process.env.PORT || 3000;

connectDB();

const Server = app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

process.on("unhandledRejection", (err) => {
  console.log(`Error: ${err.message}`);
  Server.close(() => {
    process.exit(1);
  });
});
