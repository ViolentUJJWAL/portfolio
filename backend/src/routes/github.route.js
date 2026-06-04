const express = require('express');
const gitHubRouter = express.Router();
const gitHubController = require('../controllers/gitHub.controller');
const authMiddleware = require('../middleware/auth.middleware');

gitHubRouter.patch('/sync', authMiddleware, gitHubController.getGitHubStatsSync);
gitHubRouter.get('/stats', authMiddleware, gitHubController.getGitHubStats);

module.exports = gitHubRouter;