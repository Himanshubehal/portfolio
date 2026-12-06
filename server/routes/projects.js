import express from "express";
import mongoose from "mongoose";
import Project from "../models/Project.js";
import protect from "../middleware/auth.js";

const router = express.Router();

const allowedFields = ["name", "description", "stack", "live", "github"];

function pickFields(body = {}) {
  const data = {};
  for (const field of allowedFields) {
    if (body[field] !== undefined) data[field] = body[field];
  }
  return data;
}

function sendError(error, res, message) {
  if (error.name === "ValidationError" || error.name === "CastError") {
    return res.status(400).json({ message: "Invalid project data" });
  }
  console.error(error);
  res.status(500).json({ message });
}

router.get("/", async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    sendError(error, res, "Failed to load projects");
  }
});

router.post("/", protect, async (req, res) => {
  try {
    const project = await Project.create(pickFields(req.body));
    res.status(201).json(project);
  } catch (error) {
    sendError(error, res, "Failed to create project");
  }
});

router.put("/:id", protect, async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(404).json({ message: "Project not found" });
    }
    const project = await Project.findByIdAndUpdate(id, pickFields(req.body), {
      new: true,
      runValidators: true,
    });
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }
    res.status(200).json(project);
  } catch (error) {
    sendError(error, res, "Failed to update project");
  }
});

router.delete("/:id", protect, async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.isValidObjectId(id)) {
      return res.status(404).json({ message: "Project not found" });
    }
    const project = await Project.findByIdAndDelete(id);
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }
    res.status(200).json(project);
  } catch (error) {
    sendError(error, res, "Failed to delete the project");
  }
});

export default router;