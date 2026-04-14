import express from "express";
import {
  createNotes,
  deleteNotes,
  getAllNotes,
  getNoteById,
  updateNotes,
} from "../controllers/notesController.js";

const router = express.Router();

router.get("/", getAllNotes);
router.get("/:id", getNoteById);
router.post("/", createNotes);
router.put("/:id", updateNotes);
router.delete("/:id", deleteNotes);

export default router;

// app.get("/api/notes", (req, res) => {
//   res.status(200).send("You got 10 notes");
// });
// app.post("/api/notes", (req, res) => {
//   res.status(201).json({ message: "Note created succesfully" });
// });
// app.put("/api/notes/:id", (req, res) => {
//   res.status(200).json({ message: "Note updated succesfully" });
// });
// app.delete("/api/notes/:id", (req, res) => {
//   res.status(200).json({ message: "Note deleted succesfully" });
// });
