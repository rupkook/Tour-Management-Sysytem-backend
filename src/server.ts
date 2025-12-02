/* eslint-disable no-console */
import { Server } from "http";
import mongoose from "mongoose";
import app from "./app";
let server: Server;

// server run and mongodb connections er kaj
const startServer = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://tour-management-system:bEX0AISqdJ9Qeuto@cluster0.ea6cz62.mongodb.net/tour-management-system?appName=Cluster0"
    );
    console.log("connected to DB");
    server = app.listen(5000, () => {
      console.log("server is running on port 5000");
    });
  } catch (error) {
    console.log(error);
  }
};
startServer();

process.on("SIGTERM", () => {
  console.log(
    "SIGTERM signal is recieved........ Gracefully server is shutting down"
  );
  if (server) {
    server.close(() => {
      process.exit(1);
    });
  }
  process.exit(1);
});


process.on("unhandledRejection", (err) => {
  console.log(
    "unhandledRejection is recieved........ Gracefully server is shutting down",
    err
  );
  if (server) {
    server.close(() => {
      process.exit(1);
    });
  }
  process.exit(1);
});



process.on("uncaughtException", (err) => {
  console.log(
    "uncaughtException detected server is shutting down............... ", err
  );
  if (server) {
    server.close(() => {
      process.exit(1);
    });
  }
  process.exit(1);
});
