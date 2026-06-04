const ExperienceModel = require("../models/experience.model");
const mongoose = require("mongoose");
const validateExperienceInput = require("../validators/experiences.input");

exports.getAllExperiences = async (req, res) => {
  try {
    const experiences = await ExperienceModel.find();

    return res.status(200).json({
      message: "Get all experiences",
      data: experiences,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message || "Internal server error",
    });
  }
};

exports.addExperience = async (req, res) => {
  try {
    const validation = validateExperienceInput(req.body);

    if (!validation.isValid) {
      return res.status(400).json({
        message: validation.errors[0],
        errors: validation.errors,
      });
    }

    const {
      company,
      position,
      startDate,
      endDate,
      currentWorking,
      description,
    } = req.body;

    const experience = await ExperienceModel.create({
      company: company.trim(),
      position: position.trim(),
      startDate,
      endDate: currentWorking ? null : endDate,
      currentWorking,
      description: description.trim(),
    });

    return res.status(201).json({
      message: "Experience added successfully",
      data: experience,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message || "Internal server error",
    });
  }
};

exports.updateExperience = async (req, res) => {
  try {
    const { experienceId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(experienceId)) {
      return res.status(400).json({
        message: "Invalid experience id",
      });
    }

    const experience = await ExperienceModel.findById(experienceId);

    if (!experience) {
      return res.status(404).json({ 
        message: "Experience not found",
      });
    }

    const validation = validateExperienceInput(req.body, true);

    if (!validation.isValid) {
      return res.status(400).json({
        success: false,
        message: validation.errors[0],
      });
    }

    const {
      company,
      position,
      startDate,
      endDate,
      currentWorking,
      description,
    } = req.body;

    if (company) experience.company = company.trim();

    if (position) experience.position = position.trim();

    if (startDate) experience.startDate = startDate;

    if (currentWorking !== undefined) {
      experience.currentWorking = currentWorking;

      if (currentWorking) {
        experience.endDate = null;
      }
    }

    if (endDate !== undefined && !experience.currentWorking) {
      experience.endDate = endDate;
    }

    if (description) {
      experience.description = description.trim();
    }

    await experience.save();

    return res.status(200).json({
      message: "Experience updated successfully",
      data: experience,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message || "Internal server error",
    });
  }
};

exports.deleteExperience = async (req, res) => {
  try {
    const { experienceId } = req.params;

    const experience = await ExperienceModel.findById(experienceId);

    if (!experience) {
      return res.status(404).json({
        message: "Experience not found",
      });
    }

    await experience.deleteOne();

    return res.status(200).json({
      message: "Experience deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message || "Internal server error",
    });
  }
};

exports.toggleExperienceStatus = async (req, res) => {
  try {
    const { experienceId } = req.params;

    const experience = await ExperienceModel.findById(experienceId);

    if (!experience) {
      return res.status(404).json({
        message: "Experience not found",
      });
    }

    experience.isActive = !experience.isActive;

    await experience.save();

    return res.status(200).json({
      message: `Experience ${
        experience.isActive ? "activated" : "deactivated"
      } successfully`,
      data: experience,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message || "Internal server error",
    });
  }
};
