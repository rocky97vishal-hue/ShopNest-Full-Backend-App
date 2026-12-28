// Importing essentials
const userService = require("../services/user.service");
const jwt = require("jsonwebtoken");

// Defining RegisterApi & LoginApi functions
const registerApi = async (req, res, next) => {
    try {
        const { username, email, password, role } = req.body;
        if (!username || !email || !password || !role) {
            return res.status(400).json({
                message: "All fields required"
            })
        }
        const user = await userService.registerUser(username, email, password, role);
        res.status(200).json({
            message: "Registration successful"
        })
    }
    catch (err) {
        next(err);
    }
};

const loginApi = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        if (!email || !password) {
            return res.status(400).json({
                message: "All fields required"
            })
        }
        const user = await userService.loginUser(email, password);
        const token = jwt.sign(
            { userId: user._id, username: user.username, email: user.email, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN }
        );
        res.status(200).json({
            message: "Login successful",
            token
        })
    }
    catch (err) {
        next(err);
    }
};

// Exporting essentials
module.exports = {
    registerApi, loginApi
};