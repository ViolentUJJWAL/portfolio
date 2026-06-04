const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const cookies = require('cookie-parser');

const startGithubCron = require('./jobs/startGithub.job');

const app = express();

// Middleware
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(cookies());

startGithubCron();

// import Routes
const authRouter = require('./routes/auth.route');
const gitHubRouter = require('./routes/github.route');
const portfolioRouter = require('./routes/portfolio.route');
const skillRouter = require('./routes/skill.route');
const projectRouter = require('./routes/project.route');
const experienceRouter = require('./routes/experience.route');
const contactMessageRouter = require('./routes/contactMessage.route');
const testimonialRouter = require('./routes/testimonial.route');
const visitorRouter = require('./routes/visitor.route');

// Routes
app.use('/api/visitor', visitorRouter);
app.use('/api/auth', authRouter);
app.use('/api/admin/github', gitHubRouter);
app.use('/api/admin/portfolio', portfolioRouter);
app.use('/api/admin/skill', skillRouter);
app.use('/api/admin/project', projectRouter);
app.use('/api/admin/experience', experienceRouter);
app.use('/api/admin/contact-message', contactMessageRouter);
app.use('/api/admin/testimonial', testimonialRouter);



module.exports = app;