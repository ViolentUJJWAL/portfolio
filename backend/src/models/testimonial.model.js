const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [ true, 'Name is required'],
    },
    designation: {
        type: String,
    },
    company: {
        type: String,
    },
    message: {
        type: String,
        required: [ true, 'Message is required'],
    },
    image: {
        url: {
            type: String,
        },
        fileId: {
            type: String,
        }
    },
    rating: {
        type: Number,
        min: 1,
        max: 5,
        default: 5,
    },
    status: {
        type: String,
        enum: ['Pending', 'Approved', 'Rejected'],
        default: 'Pending',
    },
}, { timestamps: true });

const TestimonialModel = mongoose.model('Testimonial', testimonialSchema);

module.exports = TestimonialModel;