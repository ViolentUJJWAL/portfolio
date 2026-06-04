const mongoose = require('mongoose');

const experienceSchema = new mongoose.Schema({
    company: {
        type: String,
        required: [ true, 'Company name is required'],
    },
    position: {
        type: String,
        required: [ true, 'Position is required'],
    },
    startDate: {
        type: Date,
        required: [ true, 'Start date is required'],
    },
    endDate: {
        type: Date,
    },
    currentWorking: {
        type: Boolean,
        default: false,
    },
    description: {
        type: String,
        required: [ true, 'Description is required'],
    },
    isActive: {
        type: Boolean,
        default: true,
    }

}, { timestamps: true });

const ExperienceModel = mongoose.model('Experience', experienceSchema);

module.exports = ExperienceModel;