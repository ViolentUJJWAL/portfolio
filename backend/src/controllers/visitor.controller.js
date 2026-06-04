const ContactMessageModel = require("../models/contactMessage.model");
const ExperienceModel = require("../models/experience.model");
const GithubStatModel = require("../models/gitHubStat.model");
const PortfolioModel = require("../models/portfolio.model");
const ProjectModel = require("../models/project.model");
const SkillModel = require("../models/skill.model");
const TestimonialModel = require("../models/testimonial.model");
const { uploadImage } = require("../services/imageUpload.service");
const sendEmail = require("../services/sendMail.service");
const validateContactMessageInput = require("../validators/contactMessage.Input");
const validateTestimonialInput = require("../validators/testimonial.input");

exports.sendContactMessage = async (req, res) => {
  try {
    const validation = validateContactMessageInput(req.body);

    if (!validation.isValid) {
      return res.status(400).json({
        message: validation.errors[0],
      });
    }

    const { name, email, subject, message } = req.body;

    const contactMessage = await ContactMessageModel.create({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      subject: subject?.trim(),
      message: message.trim(),
    });

    const thankYouHtml = `
        <div style="font-family:Arial,sans-serif;max-width:600px;margin:auto;padding:30px;border:1px solid #eee;border-radius:10px;">
        
            <h2 style="color:#2563eb;">
                Thank You, ${name} 👋
            </h2>

            <p>
                We have received your message successfully.
            </p>

            <p>
                Our team will review your inquiry and get back to you as soon as possible.
            </p>

            <div style="background:#f5f5f5;padding:15px;border-radius:8px;margin:20px 0;">
                <strong>Your Message:</strong>
                <p>${message}</p>
            </div>

            <p>
                Thank you for reaching out.
            </p>

            <p>
                Have a wonderful day 🚀
            </p>

            <hr />

            <p style="font-size:12px;color:#777;">
                This is an automated acknowledgment email.
            </p>

        </div>
        `;

    await sendEmail(email, "Thank You For Contacting Us", thankYouHtml);

    return res.status(201).json({
      message: "Message sent successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message || "Internal Server Error",
    });
  }
};

exports.sendTestimonial = async (req, res) => {
  try {
    const validation = validateTestimonialInput(req.body);

    if (!validation.isValid) {
      return res.status(400).json({
        message: validation.errors[0],
      });
    }

    const { name, designation, company, message, rating } = req.body;

    let image = {};

    if (req.file) {
      const uploadedImage = await uploadImage(req.file.buffer, "testimonials");

      image = {
        url: uploadedImage.url,
        fileId: uploadedImage.fileId,
      };
    }

    const testimonial = await TestimonialModel.create({
      name: name.trim(),
      designation: designation?.trim(),
      company: company?.trim(),
      message: message.trim(),
      rating: Number(rating) || 5,
      image,
    });

    return res.status(201).json({
      message: "Thank you for your feedback. It is pending review.",
      data: testimonial,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message || "Internal Server Error",
    });
  }
};

exports.getPortfolioWebsiteData = async (req, res) => {
  try {
    const [
      portfolio,
      skills,
      experiences,
      projects,
      githubStats,
      testimonials,
    ] = await Promise.all([
      PortfolioModel.findOne(),
      SkillModel.find({ isActive: true }),
      ExperienceModel.find({ isActive: true }).sort({ startDate: -1 }),
      ProjectModel.find({ isActive: true }).sort({ createdAt: -1 }),
      GithubStatModel.findOne(),
      TestimonialModel.find({ status: "Approved" }).sort({ createdAt: -1 }),
    ]);

    return res.status(200).json({
      message: "Get all data",
      data: {
        portfolio,
        skills,
        experiences,
        projects,
        githubStats,
        testimonials,
      },
    });
  } catch (error) {
    console.error("Get Portfolio Website Data Error:", error);

    return res.status(500).json({
      message: error.message || "Internal server error",
    });
  }
};
