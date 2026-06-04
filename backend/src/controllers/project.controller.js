const { default: mongoose } = require("mongoose");
const ProjectModel = require("../models/project.model");
const { uploadImage, deleteImage } = require("../services/imageUpload.service");
const validateProjectInput = require("../validators/project.input");

exports.getAllProjects = async (req, res) => {
  try {
    const projects = await ProjectModel.find();

    return res.status(200).json({
      message: "Get all projects",
      data: projects,
    });
  } catch (error) {
    console.log("error on get project", error);
    return res
      .status(500)
      .json({ message: error.message || "Internal server error" });
  }
};

exports.addProject = async (req, res) => {
  try {
    const validation = validateProjectInput(req.body);

    if (!validation.isValid) {
      return res.status(400).json({
        message: validation.errors[0],
        errors: validation.errors,
      });
    }

    if (!req.file) {
      return res.status(400).json({ message: "Image upload is required" });
    }

    let { title, description, technologies, githubLink, liveLink } = req.body;

    if (typeof technologies === "string") {
      technologies = technologies
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);
    }

    let image = {};

    if (req.file) {
      const uploadedImage = await uploadImage(req.file);

      image = {
        url: uploadedImage.url,
        fileId: uploadedImage.fileId,
      };
    }

    const project = await ProjectModel.create({
      title: title.trim(),
      description: description.trim(),
      technologies,
      githubLink,
      liveLink,
      image,
    });

    return res.status(201).json({
      success: true,
      message: "Project added successfully",
      data: project,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: error.message || "Internal server error",
    });
  }
};

exports.updateProject = async (req, res) => {
  try {
    const { projectId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(projectId)) {
      return res.status(400).json({
        message: "Invalid project id",
      });
    }

    const project = await ProjectModel.findById(projectId);
    if (!project) {
      return res.status(404).json({
        message: "Project not found",
      });
    }

    const validation = validateProjectInput(req.body, true);
    if (!validation.isValid) {
      return res.status(400).json({
        message: validation.errors[0],
        errors,
      });
    }

    const { title, description, githubLink, liveLink } = req.body;

    if (title) project.title = title.trim();

    if (description) project.description = description.trim();

    if (githubLink !== undefined) project.githubLink = githubLink;

    if (liveLink !== undefined) project.liveLink = liveLink;

    if (req.body.technologies !== undefined) {
      let technologies = req.body.technologies;
      if (typeof technologies === "string") {
        technologies = technologies
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean);
      }

      project.technologies = technologies;
    }

    if (req.file) {
      if (project.image?.fileId) {
        await deleteImage(project.image.fileId);
      }

      const uploadedImage = await uploadImage(req.file);

      project.image = {
        url: uploadedImage.url,
        fileId: uploadedImage.fileId,
      };
    }

    await project.save();

    return res.status(200).json({
      message: "Project updated successfully",
      data: project,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      message: error.message || "Internal server error",
    });
  }
};

exports.deleteProject = async (req, res) => {
  try {
    const { projectId } = req.params;

    const project = await ProjectModel.findById(projectId);

    if (!project) {
      return res.status(404).json({
        message: "Project not found",
      });
    }

    if (project.image?.fileId) {
      await deleteImage(project.image.fileId);
    }

    await project.deleteOne();

    return res.status(200).json({
      message: "Project deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message || "Internal server error",
    });
  }
};

exports.toggleProjectStatus = async (req, res) => {
  try {
    const { projectId } = req.params;

    const project = await ProjectModel.findById(projectId);

    if (!project) {
      return res.status(404).json({
        message: "Project not found",
      });
    }

    project.isActive = !project.isActive;

    await project.save();

    return res.status(200).json({
      message: `Project ${
        project.isActive ? "activated" : "deactivated"
      } successfully`,
      data: project,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message || "Internal server error",
    });
  }
};
