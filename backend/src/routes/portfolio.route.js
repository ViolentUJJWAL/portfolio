const express = require('express');
const portfolioRouter = express.Router();
const portfolioController = require('../controllers/portfolio.controller');
const authMiddleware = require('../middleware/auth.middleware');
const upload = require('../middleware/multer.middleware');

portfolioRouter.get('/', authMiddleware, portfolioController.getPortfolioData);
portfolioRouter.get('/seed', authMiddleware, portfolioController.portfolioSeed);
portfolioRouter.patch('/', authMiddleware, portfolioController.updatePortfolio);
portfolioRouter.post('/upload-profile-picture', upload.single('profilePicture'), authMiddleware, portfolioController.uploadProfilePicture);
portfolioRouter.post('/upload-resume', upload.single('resume'), authMiddleware, portfolioController.uploadResume);

module.exports = portfolioRouter