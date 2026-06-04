const GitHubStatModel = require('../models/gitHubStat.model');
const syncGitHubData = require('../services/githubSync.service');

exports.getGitHubStatsSync = async (req, res) => {
    try {
        const githubStats = await syncGitHubData();
        if (!githubStats) {
            return res.status(404).json({ message: 'GitHub stats not found' });
        }
        return res.status(200).json({ message: 'GitHub stats retrieved successfully', data: githubStats });
    } catch (error) {
        console.error('Error retrieving GitHub stats:', error);
        return res.status(500).json({ message: 'Error retrieving GitHub stats', error });
    }
};

exports.getGitHubStats = async (req, res) => {
    try {
        const githubStats = await GitHubStatModel.findOne()
        if (!githubStats) {
            return res.status(404).json({ message: 'GitHub stats not found' });
        }
        return res.status(200).json({ message: 'GitHub stats retrieved successfully', data: githubStats });
    } catch (error) {
        console.error('Error retrieving GitHub stats:', error);
        return res.status(500).json({ message: 'Error retrieving GitHub stats', error });
    }
};
