const TestimonialModel = require("../models/testimonial.model");
const { deleteImage } = require("../services/imageUpload.service");
const validateTestimonialInput = require("../validators/testimonial.input");



exports.getTestimonials = async (req, res) => {
  try {
    const testimonials = await TestimonialModel.find().sort({ createdAt: -1 });

    return res.status(200).json({
      message: "Get all testimonials",
      data: testimonials,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message || "Internal Server Error",
    });
  }
};

exports.changeTestimonialStatus = async (req, res) => {
  try {
    const validation = validateTestimonialInput(req.body, true);

    if (!validation.isValid) {
      return res.status(400).json({
        message: validation.errors[0],
      });
    }

    const { testimonialId } = req.params;

    const testimonial = await TestimonialModel.findById(testimonialId);

    if (!testimonial) {
      return res.status(404).json({
        message: "Testimonial not found",
      });
    }

    testimonial.status = req.body.status;

    await testimonial.save();

    return res.status(200).json({
      message: "Status updated successfully",
      data: testimonial,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message || "Internal Server Error",
    });
  }
};

exports.deleteTestimonial = async (req, res) => {
  try {
    const { testimonialId } = req.params;

    const testimonial = await TestimonialModel.findById(testimonialId);

    if (!testimonial) {
      return res.status(404).json({
        message: "Testimonial not found",
      });
    }

    if (testimonial.image?.fileId) {
      await deleteImage(testimonial.image.fileId);
    }

    await testimonial.deleteOne();

    return res.status(200).json({
      message: "Testimonial deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message || "Internal Server Error",
    });
  }
};
