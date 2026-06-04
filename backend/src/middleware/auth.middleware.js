const jwt = require('jsonwebtoken');
const UserModel = require('../models/user.model');

const authMiddleware = async(req, res, next) => {
    const authHeader = req.cookies.token || req.headers['authorization']?.split(' ')[1];
    if (!authHeader) {
        return res.status(401).json({ message: 'Access denied. No token provided.' });
    }
    try{
        const decoded = await jwt.verify(authHeader, process.env.JWT_SECRET);
        const user = await UserModel.findById(decoded.userId);
        if (!user) {
            return res.status(401).json({ message: 'Invalid token.' });
        }
        req.user = decoded;
        next();
    } catch (error) {
        return res.status(401).json({ message: 'Invalid token.' });
    }
}

module.exports = authMiddleware;