// Set custom DNS servers to avoid potential DNS resolution issues
const dns = require("dns");
dns.setServers(["8.8.8.8", "1.1.1.1"]);

// Import necessary modules and configurations
require("dotenv").config();
const app = require('./src/app');
const connectDB = require('./src/database/db');

const PORT = process.env.PORT || 3000;


const startServer = async () => {
    const dbConnection = await connectDB();
    if (dbConnection) {
        console.log('Connected to MongoDB');
    } else {
        console.error('Failed to connect to MongoDB');
        process.exit(1);
    }
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}

startServer();