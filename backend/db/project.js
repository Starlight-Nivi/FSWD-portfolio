import mongoose from "mongoose";

const ProjectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
    trim: true,
  },
  github: {
    type: String,
    trim: true,
  },
  live: {
    type: String,
    trim: true,
  },
  imageUrl: {
    type: String,
    trim: true,
  },
});

const Project = mongoose.model("Project", ProjectSchema);

export default Project;
