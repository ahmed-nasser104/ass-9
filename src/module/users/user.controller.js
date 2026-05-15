import { Router } from "express";
import {
  deleteUser,
  editUser,
  getById,
  login,
  signUp,
} from "./user.service.js";
import { auth } from "../../common/middleware/auth.js";
const router = Router();
router.get("/get-by-id", auth, async (req, res) => {
  const user = await getById(req.user.id);
  res.json({ user });
});

router.post("/users/signup", signUp);
router.post("/users/login", login);
router.patch("/edit-users", editUser);
router.delete("/delete-users", deleteUser);
export default router;
