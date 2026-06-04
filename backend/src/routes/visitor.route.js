const express = require('express');
const visitorRouter = express.Router();
const visitorController = require('../controllers/visitor.controller');

visitorRouter.post('/contact-message', visitorController.sendContactMessage);
visitorRouter.post('/testimonial', visitorController.sendTestimonial)
visitorRouter.get('/website-data', visitorController.getPortfolioWebsiteData)


module.exports = visitorRouter;