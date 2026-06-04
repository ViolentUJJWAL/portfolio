const express = require('express')
const contactMessageRouter = express.Router()
const contactMessageControllers = require('../controllers/contactMessage.controller')
const authMiddleware = require('../middleware/auth.middleware');

contactMessageRouter.get("/all", authMiddleware,contactMessageControllers.getAllMessages );
contactMessageRouter.get("/msg/:messageId", authMiddleware, contactMessageControllers.getMessageById);
contactMessageRouter.patch("/send-response/:messageId", authMiddleware, contactMessageControllers.sendResponse);
contactMessageRouter.delete("/delete/:messageId", authMiddleware, contactMessageControllers.deleteMessage);

module.exports = contactMessageRouter;