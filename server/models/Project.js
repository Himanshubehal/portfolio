import mongoose from "mongoose";

const isWebLink = (value) => {
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
};

const projectSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    description: {
      type: String,
      required: true,
      trim: true,
      maxlength: 1000,
    },
    stack: {
      type: [{ type: String, trim: true, maxlength: 40 }],
      validate: {
        validator: (list) => list.length >= 1 && list.length <= 20,
        message: "Stack needs 1 to 20 items",
      },
    },
    live: {
      type: String,
      required: true,
      trim: true,
      maxlength: 300,
      validate: { validator: isWebLink, message: "Live link must be a web address" },
    },
    github: {
      type: String,
      required: true,
      trim: true,
      maxlength: 300,
      validate: { validator: isWebLink, message: "GitHub link must be a web address" },
    },
  },
  { timestamps: true },
);

const Project = mongoose.model("Project", projectSchema);

export default Project;