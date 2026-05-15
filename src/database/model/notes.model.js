import { mongoose, Schema } from "mongoose";
const notes = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      validate: {
        validator: function (value) {
          if (value == value.toUpperCase()) {
            return false;
          }
        },
        message: "title can't be upper case",
      },
    },
    content: {
      type: String,
      unique: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "user",
    },
  },
  {
    timestamps: true,
  },
);

export const notesModel = mongoose.model("note", notes);
