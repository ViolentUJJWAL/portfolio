const cron = require("node-cron");
const syncGitHubData = require("../services/githubSync.service");

const startGithubCron = () => {
  cron.schedule("0 */12 * * *", async () => {
    try {
      console.log("GitHub Cron Started");

      await syncGitHubData();

      console.log("GitHub Cron Completed");
    } catch (error) {
      console.error(error);
    }
  });

  console.log("GitHub Cron Registered");
};

module.exports = startGithubCron;
