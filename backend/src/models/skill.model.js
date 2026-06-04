const mongoose = require('mongoose');

const skillSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [ true, 'Skill name is required'],
    },
    logo: {
        url: {
            type: String,
        },
        fileId: {
            type: String,
        }
    },
    category: {
        type: String,
        enum: ['Frontend', 'Backend', 'Database', 'DevOps', 'Tools', 'Other'],
        default: 'Other',
    },
    isActive: {
        type: Boolean,
        default: true,
    }
}, { timestamps: true });

const SkillModel = mongoose.model('Skill', skillSchema);

module.exports = SkillModel;