const gitHubModel = require('../models/gitHubStat.model');
const axios = require('axios');

const syncGitHubData = async () => {
    try {
        const username = process.env.GITHUB_USERNAME;
        const profile = await axios.get(`https://api.github.com/users/${username}`);
        const contributions = await axios.get(`https://github-contributions-api.jogruber.de/v4/${username}`);
        const existingData = await gitHubModel.findOne();
        if(existingData) {
            existingData.username = profile.data.login;
            existingData.name = profile.data.name;
            existingData.avatarUrl = profile.data.avatar_url;
            existingData.profileUrl = profile.data.html_url;
            existingData.followers = profile.data.followers;
            existingData.following = profile.data.following;
            existingData.location = profile.data.location;
            existingData.lastSynced = Date.now();
            existingData.contributions = contributions.data;
            await existingData.save();
            return existingData;
        } else {
            const newData = new gitHubModel({
                username: profile.data.login,
                name: profile.data.name,
                avatarUrl: profile.data.avatar_url,
                profileUrl: profile.data.html_url,
                followers: profile.data.followers,
                following: profile.data.following,
                location: profile.data.location,
                lastSynced: Date.now(),
                contributions: contributions.data,
            });
            await newData.save();
            return newData;
        }
    } catch (error) {
        console.error('Error syncing GitHub data:', error);
        return null;
    }
};

module.exports = syncGitHubData;