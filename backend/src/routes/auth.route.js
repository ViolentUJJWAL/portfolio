const express = require('express');
const authRouter = express.Router();
const authController = require('../controllers/auth.controller');
const authMiddleware = require('../middleware/auth.middleware');

authRouter.get('/seed', authController.userSeed);
authRouter.post('/send-otp', authController.sendOtpForLogin);
authRouter.post('/verify-otp', authController.verifyLoginOtp);
authRouter.post('/logout', authMiddleware, authController.logout);
authRouter.get('/user', authMiddleware, authController.getUserProfile);
authRouter.patch('/change-password', authMiddleware, authController.changePassword);

module.exports = authRouter;