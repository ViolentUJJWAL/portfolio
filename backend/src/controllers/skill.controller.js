const SkillModel = require("../models/skill.model");
const { deleteImage, uploadImage } = require("../services/imageUpload.service");

exports.addSkill = async (req, res) => {
  try {
    const { name, category } = req.body;

    if (!name || !name.trim() || !category) {
      return res
        .status(400)
        .json({ message: "Skill name and category is required" });
    }

    if (category) {
      const allowedCategories = [
        "Frontend",
        "Backend",
        "Database",
        "DevOps",
        "Tools",
        "Other",
      ];

      if (!allowedCategories.includes(category)) {
        return res.status(400).json({
          message: "Invalid category",
        });
      }
    }

    const existingSkill = await SkillModel.findOne({
      name: name.trim(),
    });

    if (existingSkill) {
      return res.status(409).json({ message: "Skill already exists" });
    }

    if (!req.file) {
      return res.status(400).json({ message: "Logo upload is required" });
    }

    let logo = {};

    if (!req.file.mimetype.startsWith("image/")) {
      return res.status(400).json({ message: "Only image files are allowed" });
    }

    const uploadedImage = await uploadImage(req.file);

    logo = {
      url: uploadedImage.url,
      fileId: uploadedImage.fileId,
    };

    const skill = await SkillModel.create({
      name: name.trim(),
      category,
      logo,
    });

    return res.status(201).json({
      message: "Skill added successfully",
      data: skill,
    });
  } catch (error) {
    console.error("Add Skill Error:", error);
    return res.status(500).json({
      message: error.message || "Internal server error",
    });
  }
};

exports.updateSkill = async (req, res) => {
  try {
    const { skillId } = req.params;
    const { name, category } = req.body;

    const skill = await SkillModel.findById(skillId);

    if (!skill) {
      return res.status(404).json({
        message: "Skill not found",
      });
    }

    if (name && name.trim()) {
      const existingSkill = await SkillModel.findOne({
        _id: { $ne: skillId },
        name: name.trim(),
      });

      if (existingSkill) {
        return res.status(409).json({
          message: "Skill name already exists",
        });
      }

      skill.name = name.trim();
    }

    if (category) {
      const allowedCategories = [
        "Frontend",
        "Backend",
        "Database",
        "DevOps",
        "Tools",
        "Other",
      ];

      if (!allowedCategories.includes(category)) {
        return res.status(400).json({
          success: false,
          message: "Invalid category",
        });
      }

      skill.category = category;
    }

    // Logo update
    if (req.file) {
      if (skill.logo?.fileId) {
        await deleteImage(skill.logo.fileId);
      }

      const uploadedImage = await uploadImage(req.file);

      skill.logo = {
        url: uploadedImage.url,
        fileId: uploadedImage.fileId,
      };
    }

    await skill.save();

    return res.status(200).json({
      message: "Skill updated successfully",
      data: skill,
    });
  } catch (error) {
    console.error("Update Skill Error:", error);

    return res.status(500).json({
      message: error.message || "Internal server error",
    });
  }
};

exports.deleteSkill = async (req, res) => {
  try {
    const { skillId } = req.params;

    const skill = await SkillModel.findById(skillId);

    if (!skill) {
      return res.status(404).json({
        message: "Skill not found",
      });
    }

    // Delete image
    if (skill.logo?.fileId) {
      await deleteImage(skill.logo.fileId);
    }

    await SkillModel.findByIdAndDelete(skillId);

    return res.status(200).json({
      message: "Skill deleted successfully",
    });
  } catch (error) {
    console.error("Delete Skill Error:", error);

    return res.status(500).json({
      message: error.message || "Internal server error",
    });
  }
};

exports.toggleActiveSkill = async (req, res) => {
  try {
    const { skillId } = req.params;

    const skill = await SkillModel.findById(skillId);

    if (!skill) {
      return res.status(404).json({
        message: "Skill not found",
      });
    }

    skill.isActive = !skill.isActive;

    await skill.save();

    return res.status(200).json({
      message: `Skill ${
        skill.isActive ? "activated" : "deactivated"
      } successfully`,
      data: skill,
    });
  } catch (error) {
    console.error("Toggle Skill Error:", error);

    return res.status(500).json({
      message: error.message || "Internal server error",
    });
  }
};

exports.getSkills = async (req, res) => {
  try {
    const skillData = await SkillModel.find();

    return res.status(200).json({
      message: "Get all skill data",
      data: skillData,
    });
  } catch (error) {
    console.error("Toggle Skill Error:", error);

    return res.status(500).json({
      message: error.message || "Internal server error",
    });
  }
};
