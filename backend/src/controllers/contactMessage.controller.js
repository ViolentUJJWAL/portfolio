const mongoose = require("mongoose");
const ContactMessageModel = require("../models/contactMessage.model");
const sendEmail = require("../services/sendMail.service");
const validateContactMessageInput = require("../validators/contactMessage.Input");

exports.getAllMessages = async (req, res) => {
  try {
    const page = Number(req.query.page) || 1;

    const limit = Number(req.query.limit) || 10;

    const skip = (page - 1) * limit;

    const filter = {};

    if (req.query.isRead !== undefined) {
      filter.isRead = req.query.isRead === "true";
    }

    const [messages, total] = await Promise.all([
      ContactMessageModel.find(filter)
        .select("name email subject isRead createdAt")
        .sort({
          createdAt: -1,
        })
        .skip(skip)
        .limit(limit),

      ContactMessageModel.countDocuments(filter),
    ]);

    return res.status(200).json({
      message: "Get contact messages",
      data: messages,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message || "Internal Server Error",
    });
  }
};

exports.getMessageById = async (req, res) => {
  try {
    const { messageId } = req.params;

    if (!mongoose.Types.ObjectId.isValid(messageId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid message id",
      });
    }

    const message = await ContactMessageModel.findByIdAndUpdate(
      messageId,
      {
        isRead: true,
      },
      {
        new: true,
      },
    );

    if (!message) {
      return res.status(404).json({
        message: "Message not found",
      });
    }

    return res.status(200).json({
      message: "Get message",
      data: message,
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message,
    });
  }
};

exports.deleteMessage = async (req, res) => {
  try {
    const { messageId } = req.params;

    const message = await ContactMessageModel.findById(messageId);

    if (!message) {
      return res.status(404).json({
        message: "Message not found",
      });
    }

    await message.deleteOne();

    return res.status(200).json({
      message: "Message deleted successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message || "Internal Server Error",
    });
  }
};

exports.sendResponse = async (req, res) => {
  try {
    const { messageId } = req.params;

    const validation = validateContactMessageInput(req.body, true);

    if (!validation.isValid) {
      return res.status(400).json({
        message: validation.errors[0],
      });
    }

    const contact = await ContactMessageModel.findById(messageId);

    if (!contact) {
      return res.status(404).json({
        message: "Message not found",
      });
    }

    const { adminResponse } = req.body;

    const html = `
        <div style="font-family:Arial,sans-serif;max-width:650px;margin:auto;padding:25px;">
        
            <h2>
                Hello ${contact.name},
            </h2>

            <p>
                Thank you for contacting us.
            </p>

            <p>
                Below is our response:
            </p>

            <div style="background:#f8fafc;padding:20px;border-left:4px solid #2563eb;">
                ${adminResponse}
            </div>

            <br/>

            <p>
                Best Regards,
            </p>

            <strong>
                Support Team
            </strong>

        </div>
        `;

    await sendEmail(
      contact.email,
      `Re: ${contact.subject || "Your Inquiry"}`,
      html,
    );

    contact.adminResponse = adminResponse;

    contact.isRead = true;

    await contact.save();

    return res.status(200).json({
      message: "Response sent successfully",
    });
  } catch (error) {
    return res.status(500).json({
      message: error.message || "Internal Server Error",
    });
  }
};
