const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
    username: {
        type: String,
        required: [ true, 'Username is required'],
        unique: [true, 'Username must be unique'],
    },
    email: {
        type: String,
        required: [ true, 'Email is required'],
        unique: [true, 'Email must be unique'],
    },
    password: {
        type: String,
        required: [ true, 'Password is required'],
    },    
    role: {
        type: String,
        default: 'admin',
    },
    otp: {
        token: {
            type: String,
        },
    }

}, { timestamps: true });

userSchema.pre('save', async function () {
    if (!this.isModified('password')) {
        return;
    }

    const salt = await bcrypt.genSalt(
        parseInt(process.env.SALT_ROUNDS) || 10
    );

    this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.comparePassword = async function (candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};

const UserModel = mongoose.model('User', userSchema);

module.exports = UserModel;