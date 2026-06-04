const mongoose = require('mongoose');

const contactMessageSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [ true, 'Name is required'],
    },
    email: {
        type: String,
        required: [ true, 'Email is required'],
    },
    subject: {
        type: String,
    },
    message: {
        type: String,
        required: [ true, 'Message is required'],
    },
    isRead: {
        type: Boolean,
        default: false,
    },
    adminResponse: {
        type: String,
    },
}, { timestamps: true });

const ContactMessageModel = mongoose.model('ContactMessage', contactMessageSchema);

module.exports = ContactMessageModel;
