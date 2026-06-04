const express = require("express")
const projectRoutes = express.Router()
const projectControllers = require("../controllers/project.controller")
const authMiddleware = require('../middleware/auth.middleware');
const upload = require("../middleware/multer.middleware")

projectRoutes.get("/get", authMiddleware, projectControllers.getAllProjects);
projectRoutes.post("/add", authMiddleware, upload.single("image"), projectControllers.addProject);
projectRoutes.patch("/update/:projectId", authMiddleware, upload.single("image"), projectControllers.updateProject);
projectRoutes.delete("/delete/:projectId", authMiddleware, projectControllers.deleteProject);
projectRoutes.patch("/toggle-active/:projectId", authMiddleware, projectControllers.toggleProjectStatus)

module.exports = projectRoutes