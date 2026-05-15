import mongoose from "mongoose";
export const databaseConnection = () => {
  mongoose
    .connect("mongodb://127.0.0.1:27017/ass_9")
    .then(() => console.log("database is runing"))
    .catch((err) => console.log("error happend" + err));
};
