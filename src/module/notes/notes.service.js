import jwt from "jsonwebtoken";
import { notesModel } from "../../database/model/notes.model.js";
import mongoose from "mongoose";

export const getUserNote = async (id, userId) => {
  try {
    const user = await notesModel
      .findOne({ _id: id, userId })
      .populate("userId");
    if (user) {
      return { message: "user founded", user };
    } else {
      return { message: "user not founded" };
    }
  } catch (error) {
    return { message: "error happend", error };
  }
};

export const getAllUser = async (userId) => {
  const users = await notesModel
    .find({ userId })
    .select("title userId createdAt")
    .populate("userId", "email");
  if (users) {
    return { message: "user founded", users };
  } else {
    return { messae: "user not found" };
  }
};

export const getAllUserByTitle = async (titleQuery, userId) => {
  const users = await notesModel.aggregate([
    {
      $match: {
        title: { $regex: titleQuery, $options: "i" },
        userId: new mongoose.Types.ObjectId(userId),
      },
    },
    {
      $lookup: {
        from: "users",
        localField: "userId",
        foreignField: "_id",
        as: "user",
      },
    },
    {
      $unwind: "$user",
    },
    {
      $project: {
        title: 1,
        content: 1,
        "user.name": 1,
        "user.email": 1,
      },
    },
  ]);

  if (users.length > 0) {
    return { message: "user founded", users };
  } else {
    return { messae: "user not found" };
  }
};

export const getUserContent = async (content, userId) => {
  try {
    const user = await notesModel
      .findOne({ content, userId })
      .populate("userId");
    if (user) {
      return { messae: "user founded", user };
    } else {
      return { messae: "user not founded" };
    }
  } catch (error) {
    return { message: "error happend", error };
  }
};

export const getUser = async (userId, data) => {
  try {
    const { page, limit } = data;
    const user = await notesModel
      .find({ userId })
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .populate("userId");
    if (user) {
      return { messae: "user founded", user };
    } else {
      return { messae: "user not founded" };
    }
  } catch (error) {
    return { message: "error happend", error };
  }
};

export const postNotes = async (req, res) => {
  try {
    const { authorization } = req.headers;
    const { title, content } = req.body;
    const userToken = jwt.verify(authorization, "route");
    const addNote = await notesModel.insertOne({
      title,
      content,
      userId: userToken.id,
    });
    if (addNote) {
      return res.json({ messae: "note added" });
    } else {
      return res.json({ messae: "can't add note" });
    }
  } catch (error) {
    return res.json({ message: "error happend", error });
  }
};

export const editNotes = async (id, userId, data) => {
  try {
    const { title } = data;
    const updatedUser = await notesModel.updateOne(
      { _id: id, userId },
      { title },
    );
    if (updatedUser) {
      return { message: "user updated" };
    } else {
      return { message: "user not updated" };
    }
  } catch (error) {
    return { message: "error happend", error };
  }
};

export const editAllNotes = async (id, userId, data) => {
  try {
    const { title, content } = data;
    const updatedUser = await notesModel.findOneAndReplace(
      { _id: id, userId },
      { title, content },
      { new: true },
    );
    if (updatedUser) {
      return { message: "user updated" };
    } else {
      return { message: "user not updated" };
    }
  } catch (error) {
    return { message: "error happend", error };
  }
};

export const deleteUser = async (id, userId) => {
  try {
    const deletedUser = await notesModel.deleteOne({ _id: id, userId });
    if (deletedUser.deletedCount > 0) {
      return { message: "user deleted" };
    } else {
      return { message: "can't find user" };
    }
  } catch (error) {
    return { message: "error happend", error };
  }
};

export const deleteAllUsers = async (userId) => {
  const deletedUser = await notesModel.deleteMany({ userId });
  if (deletedUser.deletedCount > 0) {
    return { message: "users deleted" };
  } else {
    return { message: "users not found" };
  }
};
