const express = require("express");
const testimonialRouter = express.Router();
const testimonialController = require("../controllers/testimonial.controller");
const authMiddleware = require("../middleware/auth.middleware");

testimonialRouter.get('/get', authMiddleware, testimonialController.getTestimonials);
testimonialRouter.patch('/change-status/:testimonialId', authMiddleware, testimonialController.changeTestimonialStatus)
testimonialRouter.delete('/delete/:testimonialId', authMiddleware, testimonialController.deleteTestimonial);

module.exports = testimonialRouter;