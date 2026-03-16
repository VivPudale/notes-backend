const express = require("express");
const {
  createNotes,
  showNotes,
  updateNotes,
  deleteNotes,
} = require("../controllers/notes.controller");

const notesRouter = express.Router();

notesRouter.post("/notes", createNotes);
notesRouter.get("/notes", showNotes);
notesRouter.patch("/notes/update/:id", updateNotes);
notesRouter.delete("/notes/delete/:id", deleteNotes);

module.exports = notesRouter;
