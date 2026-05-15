import jwt from "jsonwebtoken";
export const generateToken = (data) => {
  const token = jwt.sign(data, "route", { expiresIn: "1h" });
  return token;
};
