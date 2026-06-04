const express = require("express")
const skillRoutes = express.Router()
const skillControllers = require("../controllers/skill.controller")
const authMiddleware = require('../middleware/auth.middleware');
const upload = require("../middleware/multer.middleware")

skillRoutes.get("/get", authMiddleware, skillControllers.getSkills);
skillRoutes.post("/add", authMiddleware, upload.single("logo"), skillControllers.addSkill);
skillRoutes.patch("/update/:skillId", authMiddleware, upload.single("logo"), skillControllers.updateSkill);
skillRoutes.delete("/delete/:skillId", authMiddleware, skillControllers.deleteSkill);
skillRoutes.patch("/toggle-active/:skillId", authMiddleware, skillControllers.toggleActiveSkill)

module.exports = skillRoutes