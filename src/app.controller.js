import express from "express";
import { databaseConnection } from "./database/connection.js";
import userRouter from "./module/users/user.controller.js";
import notesRouter from "./module/notes/notes.controller.js";
export const bootstrap = () => {
  const app = express();
  app.use(express.json());
  app.use("/users", userRouter);
  app.use("/notes", notesRouter);
  databaseConnection();
  app.get("/", (req, res) => {
    res.json({ message: "welocme to our server" });
  });
  app.listen(3000, () => console.log("server is runing on port 3000"));
};
