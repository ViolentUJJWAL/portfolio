const mongoose = require('mongoose');

const githubStatSchema = new mongoose.Schema({
    username: {
        type: String,
    },
    name:{
        type: String,
    },
    avatarUrl: {
        type: String,
    },
    profileUrl: {
        type: String,
    },
    followers: {
        type: Number,
    },
    following: {
        type: Number,
    },
    location: {
        type: String,
    },
    public_repos: {
        type: Number,
    },
    contributions: {
        type: Object,
    },
    lastSynced: {
        type: Date,
        default: Date.now,
    }
}, { timestamps: true });

const GithubStatModel = mongoose.model('GithubStat', githubStatSchema);

module.exports = GithubStatModel;