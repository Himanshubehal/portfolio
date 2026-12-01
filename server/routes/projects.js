import express from "express";
import Project from "../models/Project.js";
import protect from "../middleware/auth.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const projects = await Project.find().sort({ createdAt: -1 });
    res.json(projects);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to load projects" });
  }
});

router.post("/", protect, async (req, res) => {
  try {
    const { name, description, stack, live, github } = req.body;
    if (!name || !description || !stack || !live || !github) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const project = await Project.create({
      name,
      description,
      stack,
      live,
      github,
    });
    res.status(201).json(project);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to create project" });
  }
});

router.delete("/:id", protect, async (req, res) => {
  try {
    const { id } = req.params;
    const project = await Project.findByIdAndDelete(id);
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }
    res.status(200).json(project);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to delete the project" });
  }
});

router.put("/:id", protect, async (req, res) => {
  try {
    const { id } = req.params;
    const project = await Project.findByIdAndUpdate(id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!project) {
      return res.status(404).json({ message: "Project not found" });
    }
    res.status(200).json(project);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to update project" });
  }
});

export default router;
