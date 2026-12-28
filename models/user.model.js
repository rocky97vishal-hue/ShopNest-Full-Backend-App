// Importing the essentials
const mongoose = require("mongoose");
// Defining user model
const userModel = new mongoose.Schema({
    username: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    password: {
        type: String,
        required: true
    },
    role: {
        type: String,
        required: true,
        enum: ["seller", "customer"]
    }
});

const user = mongoose.model("User", userModel);
// Exporting model
module.exports = user;