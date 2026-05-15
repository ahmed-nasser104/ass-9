import { userModel } from "../../database/model/user.model.js";
import jwt from "jsonwebtoken";
import { compareHash, generateHash } from "../../common/utils/hashing.js";
import { generateToken } from "../../common/utils/token.js";

export const getById = async (id) => {
  try {
    const user = await userModel.findOne({ _id: id });
    return user;
  } catch (error) {
    return { message: "error happens", error };
  }
};

export const signUp = async (req, res) => {
  try {
    const { email, name, password, age, phone } = req.body;
    const userEmail = await userModel.findOne({ email });
    if (userEmail) {
      return res.json({ message: "email already exist" });
    }
    const hashPassword = await generateHash(password);
    const userSignUp = await userModel.insertOne({
      email,
      name,
      password: hashPassword,
      age,
      phone,
    });
    if (userSignUp) {
      return res.json({ message: "user added " });
    } else {
      return res.josn({ message: "can't add user" });
    }
  } catch (error) {
    res.json({ message: "error happens", error });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const userEmail = await userModel.findOne({ email });
    if (!userEmail) {
      return res.json({ message: "user not founded " });
    }
    const isTrue = await compareHash(password, userEmail.password);
    if (isTrue) {
      const token = generateToken({ id: userEmail._id });
      res.json({ message: "login success", token });
    } else {
      res.json({ message: "login failed , password is incorrect" });
    }
  } catch (error) {
    res.json({ message: "error happens", error });
  }
};

export const editUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const { authorization } = req.headers;
    const userEmail = await userModel.findOne({ email });
    if (!userEmail) {
      res.json({ message: "user not found" });
    }
    const tokenUser = jwt.verify(authorization, "route");
    const updatedUser = await userModel.updateOne(
      { _id: tokenUser.id },
      { email, password },
    );
    if (updatedUser.acknowledged) {
      return res.json({ message: "user updated" });
    } else {
      return res.json({ message: "no user updated" });
    }
  } catch (error) {
    return res.json({ message: "error happens", error });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { authorization } = req.headers;
    const tokenUser = jwt.verify(authorization, "route");
    const deletedUser = await userModel.deleteOne({ _id: tokenUser.id });
    if (deleteUser) {
      return res.json({ message: "user deleted" });
    } else {
      return res.json({ message: "no user deleted" });
    }
  } catch (error) {
    return res.json({ message: "error happens", error });
  }
};
