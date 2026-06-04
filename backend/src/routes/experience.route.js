const express = require("express")
const experienceRouter = express.Router()
const experienceControllers = require("../controllers/experience.controller")
const authMiddleware = require('../middleware/auth.middleware');

experienceRouter.get("/get", authMiddleware, experienceControllers.getAllExperiences);
experienceRouter.post("/add", authMiddleware, experienceControllers.addExperience);
experienceRouter.patch("/update/:experienceId", authMiddleware, experienceControllers.updateExperience);
experienceRouter.delete("/delete/:experienceId", authMiddleware, experienceControllers.deleteExperience);
experienceRouter.patch("/toggle-active/:experienceId", authMiddleware, experienceControllers.toggleExperienceStatus)

module.exports = experienceRouter