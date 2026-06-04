const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Project title is required"],
    },
    description: {
      type: String,
      required: [true, "Project description is required"],
    },
    technologies: {
      type: [String],
      required: [true, "Project technologies are required"],
    },
    image: {
      url: {
        type: String,
      },
      fileId: {
        type: String,
      },
    },
    githubLink: {
      type: String,
    },
    liveLink: {
      type: String,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true },
);

const ProjectModel = mongoose.model("Project", projectSchema);

module.exports = ProjectModel;
