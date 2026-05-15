import jwt from "jsonwebtoken";

export const auth = (req, res, next) => {
  const { authorization } = req.headers;
  const decod = jwt.verify(authorization, "route");
  req.user = decod;
  next();
};
