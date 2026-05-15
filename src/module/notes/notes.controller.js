import { Router } from "express";
import {
  deleteAllUsers,
  deleteUser,
  editAllNotes,
  editNotes,
  getAllUser,
  getAllUserByTitle,
  getUser,
  getUserContent,
  getUserNote,
  postNotes,
} from "./notes.service.js";
import { auth } from "../../common/middleware/auth.js";
const router = Router();
router.get("/notes/paginate-sort", auth, async (req, res) => {
  const user = await getUser(req.user.id, req.query);
  res.json(user);
});
router.get("/notes/:id", auth, async (req, res) => {
  const { id } = req.params;
  const user = await getUserNote(id, req.user.id);
  res.json(user);
});
router.get("/note-by-content", auth, async (req, res) => {
  const { content } = req.query;
  const user = await getUserContent(content, req.user.id);
  res.json(user);
});
router.get("/note-with-user", auth, async (req, res) => {
  const user = await getAllUser(req.user.id);
  res.json(user);
});
router.get("/aggregate", auth, async (req, res) => {
  const { title } = req.query;
  const user = await getAllUserByTitle(title, req.user.id);
  res.json(user);
});
router.post("/post-notes", postNotes);
router.patch("/edit-notes/:id", auth, async (req, res) => {
  const { id } = req.params;
  const user = await editNotes(id, req.user.id, req.body);
  res.json(user);
});
router.put("/notes/replace/:id", auth, async (req, res) => {
  const { id } = req.params;
  const user = await editAllNotes(id, req.user.id, req.body);
  res.json(user);
});
router.delete("/delete-notes/:id", auth, async (req, res) => {
  const { id } = req.params;
  const userDeleted = await deleteUser(id, req.user.id);
  res.json(userDeleted);
});
router.delete("/notes-delete", auth, async (req, res) => {
  const deletedUsers = await deleteAllUsers(req.user.id);
  res.json(deletedUsers);
});
export default router;
