const portfolioModel = require('../models/portfolio.model');
const { deleteImage, uploadImage } = require('../services/imageUpload.service');
const emptyTempFolder = require('../utils/emptyTempFolder.util');

exports.portfolioSeed = async (req, res) => {
    try {
        const existingPortfolio = await portfolioModel.findOne();
        if (existingPortfolio) {
            return res.status(400).json({ message: 'Portfolio data already exists' });
        }
        const newPortfolio = new portfolioModel({
            fullName: 'Ujjwal Kumar',
            title: 'Full Stack Developer',
            subtitle: 'Passionate about building impactful software solutions',
            shortBio: 'Experienced in developing web applications using modern technologies.',
            longBio: 'I am a full stack developer with a strong background in building scalable web applications. I have experience working with various technologies and frameworks, and I am passionate about creating software that makes a difference.',
            email: 'ujjwal@example.com',
            phone: '+1234567890',
            location: 'City, Country',
        });
        await newPortfolio.save();
        return res.status(201).json({ message: 'Portfolio data seeded successfully', portfolio: newPortfolio });
    } catch (error) {
        console.log('Error seeding portfolio data:', error);
        return res.status(500).json({ message: 'Error seeding portfolio data', error });
    }
};

exports.updatePortfolio = async (req, res) => {
    try {
        const portfolio = await portfolioModel.findOne();
        if (!portfolio) {
            return res.status(404).json({ message: 'Portfolio data not found' });
        }
        const { fullName, title, subtitle, shortBio, longBio, email, phone, location, socialLinks } = req.body;
        if(fullName) portfolio.fullName = fullName;
        if(title) portfolio.title = title;
        if(subtitle) portfolio.subtitle = subtitle;
        if(shortBio) portfolio.shortBio = shortBio;
        if(longBio) portfolio.longBio = longBio;
        if(email) portfolio.email = email;
        if(phone) portfolio.phone = phone;
        if(location) portfolio.location = location;
        if(socialLinks) {
            if(socialLinks.linkedin) portfolio.socialLinks.linkedin = socialLinks.linkedin;
            if(socialLinks.github) portfolio.socialLinks.github = socialLinks.github;
            if(socialLinks.portfolio) portfolio.socialLinks.portfolio = socialLinks.portfolio;
        }
        await portfolio.save();
        return res.status(200).json({ message: 'Portfolio updated successfully', portfolio });
    } catch (error) {
        console.error('Error updating portfolio:', error);
        return res.status(500).json({ message: 'Error updating portfolio', error });
    }
};

exports.uploadProfilePicture = async (req, res) => {
    try {
        const portfolio = await portfolioModel.findOne();
        if (!portfolio) {
            return res.status(404).json({ message: 'Portfolio data not found' });
        }
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }
        if(!req.file.mimetype.startsWith('image/')) {
            return res.status(400).json({ message: 'Only image files are allowed' });
        }
        if(portfolio.profileImage && portfolio.profileImage.fileId) {
            // Delete the old profile picture from ImageKit
            await deleteImage(portfolio.profileImage.fileId);
        }
        const fileUploadResult = await uploadImage(req.file);
        if (!fileUploadResult) {
            return res.status(500).json({ message: 'Error uploading image' });
        }
        console.log(fileUploadResult)
        portfolio.profileImage = {
            url: fileUploadResult.url,
            fileId: fileUploadResult.fileId
        };
        await portfolio.save();
        return res.status(200).json({ message: 'Profile picture uploaded successfully', profileImage: portfolio.profileImage.url });
    } catch (error) {
        console.error('Error uploading profile picture:', error);
        return res.status(500).json({ message: 'Error uploading profile picture', error });
    }
};

exports.uploadResume = async (req, res) => {
    try {
        const portfolio = await portfolioModel.findOne();
        if (!portfolio) {
            return res.status(404).json({ message: 'Portfolio data not found' });
        }
        if (!req.file) {
            return res.status(400).json({ message: 'No file uploaded' });
        }
        if(req.file.mimetype !== 'application/pdf') {
            return res.status(400).json({ message: 'Only PDF files are allowed' });
        }
        if(portfolio.resume && portfolio.resume.fileId) {
            // Delete the old resume from ImageKit
            await deleteImage(portfolio.resume.fileId);
        }
        const fileUploadResult = await uploadImage(req.file);
        if (!fileUploadResult) {
            return res.status(500).json({ message: 'Error uploading file' });
        }
        portfolio.resume = {
            url: fileUploadResult.url,
            fileId: fileUploadResult.fileId
        };
        await portfolio.save();
        return res.status(200).json({ message: 'Resume uploaded successfully', resume: portfolio.resume.url });
    } catch (error) {
        console.error('Error uploading resume:', error);
        return res.status(500).json({ message: 'Error uploading resume', error });
    }
};

exports.getPortfolioData = async (req, res) => {
    try {
        const portfolio = await portfolioModel.findOne();
        if (!portfolio) {
            return res.status(404).json({ message: 'Portfolio data not found' });
        }
        return res.status(200).json({ message: 'Portfolio data retrieved successfully', portfolio });
    } catch (error) {
        console.error('Error retrieving portfolio data:', error);
        return res.status(500).json({ message: 'Error retrieving portfolio data', error });
    }
};
