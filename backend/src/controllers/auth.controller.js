const UserModel = require('../models/user.model');
const sendEmail = require('../services/sendMail.service');
const jwt = require('jsonwebtoken');

exports.userSeed = async (req, res) => {
    try{
        const existingUser = await UserModel.findOne();
        if (existingUser) {
            return res.status(400).json({ message: 'User data already exists' });
        }
        const newUser = new UserModel({
            username: process.env.ADMIN_USERNAME,
            email: process.env.ADMIN_EMAIL,
            password: process.env.ADMIN_PASSWORD,
        });
        await newUser.save();
        return res.status(201).json({ message: 'User data seeded successfully', user: newUser });
    }catch (error) {
        console.log('Error seeding user data:', error);
        return res.status(500).json({ message: 'Error seeding user data', error });
    }
};

exports.sendOtpForLogin = async (req, res) => {
    try {
        const {password} = req.body;
        const user = await UserModel.findOne()
        if (!user) {
            return res.status(404).json({ message: 'User not created contact backend' });
        }
        const isMatch = await user.comparePassword(password);
        if (!isMatch){
            return res.status(401).json({ message: 'Invalid password' });
        }
        // Generate OTP and send it to the user's email (this is a placeholder, implement your OTP generation and email sending logic)
        const otp = Math.floor(100000 + Math.random() * 900000).toString(); // Generate a 6-digit OTP
        const otpExpiry = Date.now() + 5 * 60 * 1000; // OTP expires in 5 minutes

        // Here you would send the OTP to the user's email using your email service
        const sentOtp = await sendEmail(user.email, 'Your Login OTP', `<p>Your OTP for login is: <b>${otp}</b>. It will expire in 5 minutes.</p>`);
        if(!sentOtp){
            return res.status(500).json({ message: 'Error sending OTP email' });
        }
        
        const otpToken = await jwt.sign({ otp, otpExpiry }, process.env.JWT_SECRET, { expiresIn: '5m' });
        user.otp.token = otpToken;
        await user.save();
        
        return res.status(200).json({ message: 'OTP sent for login'}); 
    } catch (error) {
        return res.status(500).json({ message: 'Error sending OTP for login', error });
    }
};

exports.verifyLoginOtp = async (req, res) => {
    try {
        const { otp } = req.body;
        const user = await UserModel.findOne();
        if (!user) {
            return res.status(404).json({ message: 'User not created contact backend' });
        }
        try{
            const decodedOtp = jwt.verify(user.otp.token, process.env.JWT_SECRET);
            if (decodedOtp.otp !== otp || decodedOtp.otpExpiry < Date.now()) {
                return res.status(401).json({ message: 'OTP expired or invalid' });
            }
        }catch (error){
            return res.status(401).json({ message: 'OTP expired or invalid' });
        }
        const token = jwt.sign({ userId: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '1d' });
        user.otp.token = null; // Clear OTP token after successful verification
        await user.save();

        res.cookie('token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            maxAge: 24 * 60 * 60 * 1000, // 1 day
        });

        return res.status(200).json({ message: 'Login successful', token });
    } catch (error) {
        return res.status(500).json({ message: 'Error verifying OTP for login', error });
    }
};

exports.logout = async (req, res) => {
    try {
        res.clearCookie('token', {
            httpOnly: true,
            secure: true,
            sameSite: 'strict',
        });
        return res.status(200).json({ message: 'Logout successful' });
    }catch (error) {
        return res.status(500).json({ message: 'Error during logout', error });
    }
};

exports.getUserProfile = async (req, res) => {
    try {
        const userId = req.user.userId;
        const user = await UserModel.findById(userId).select('-password -otp');
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        return res.status(200).json({ user });
    } catch (error) {
        return res.status(500).json({ message: 'Error fetching user profile', error });
    }
};

exports.changePassword = async (req, res) => {
    try {
        const userId = req.user.userId;
        const { currentPassword, newPassword } = req.body;
        if(!currentPassword || !newPassword){
            return res.status(400).json({ message: 'Current password and new password are required' });
        }
        const user = await UserModel.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        const isMatch = await user.comparePassword(currentPassword);
        if (!isMatch){
            return res.status(401).json({ message: 'Current password is incorrect' });
        }
        user.password = newPassword;
        await user.save();
        return res.status(200).json({ message: 'Password changed successfully' });
    } catch (error) {
        return res.status(500).json({ message: 'Error changing password', error });
    }
};