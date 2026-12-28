// Importing essentials
const userModel = require("../models/user.model");
const bcrypt = require("bcrypt");

// Defining essential functions
const registerUser = async (username, email, password, role) => {
    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
        throw new Error("Email already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await userModel.create({
        username, email, password: hashedPassword, role
    });

    return user;
};

const loginUser = async (email, password) => {
    const existingUser = await userModel.findOne({ email }).select("+password");
    if (!existingUser) {
        throw new Error("Invalid email or password");
    }

    const passwordMatch = await bcrypt.compare(password, existingUser.password);
    if (!passwordMatch) {
        throw new Error("Invalid email or password");
    }
    return existingUser;
};

// Exporting essentials
module.exports = {
    registerUser, loginUser
};