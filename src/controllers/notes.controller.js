const notesModel = require("../models/notes.model");

const createNotes = async (req, res) => {
  const { title, description } = req.body;

  try {
    const notes = await notesModel.create({
      title: title,
      description: description,
    });

    res.status(201).json({
      message: "Notes created successfully",
      notes,
    });
  } catch (error) {
    res.status(409).json({
      message: "Error in creating notes",
      error: error.message,
    });
  }
};

const showNotes = async (req, res) => {
  try {
    const notes = await notesModel.find();
    res.status(200).json({
      message: "Notes Fetched Successfully",
      notes,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error in fetching notes",
      error: error.message,
    });
  }
};

const updateNotes = async (req, res) => {
  const id = req.params.id;
  //   const { title, description } = req.body;

  try {
    const notes = await notesModel.findByIdAndUpdate(id, req.body, {
      new: true,
    });

    res.status(200).json({
      message: "Notes updated successfully",
      notes,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error while updating notes",
      error: error.message,
    });
  }
};

const deleteNotes = async (req, res) => {
  const id = req.params.id;
  try {
    const notes = await notesModel.findByIdAndDelete(id);
    res.status(200).json({
      message: "Notes deleted successfully",
      deletedNotes: notes,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error while deleting notes",
      error: error.message,
    });
  }
};

module.exports = { createNotes, showNotes, updateNotes, deleteNotes };
