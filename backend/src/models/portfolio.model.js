const mongoose = require('mongoose');

const portfolioSchema = new mongoose.Schema({
    fullName: {
        type: String,
        required: [ true, 'Full name is required'],
    },
    title: {
        type: String,
        required: [ true, 'Title is required'],
    },
    subtitle: {
        type: String,
        required: [ true, 'Subtitle is required'],
    },
    shortBio: {
        type: String,
        required: [ true, 'Short bio is required'],
    },
    longBio: {
        type: String,
        required: [ true, 'Long bio is required'],
    },
    email: {
        type: String,
        required: [ true, 'Email is required'],
    },
    phone: {
        type: String,
        required: [ true, 'Phone is required'],
    },
    location: {
        type: String,
        required: [ true, 'Location is required'],
    },
    profileImage: {
        url: {
            type: String,
        },
        fileId: {
            type: String,
        }
    },
    resume: {
        url: {
            type: String,
        },
        fileId: {
            type: String,
        }
    },
    socialLinks: {
        linkedin: {
            type: String,
        },
        github: {
            type: String,
        },
        portfolio: {
            type: String,
        }
    }
}, { timestamps: true });


const PortfolioModel = mongoose.model('Portfolio', portfolioSchema);

module.exports = PortfolioModel;