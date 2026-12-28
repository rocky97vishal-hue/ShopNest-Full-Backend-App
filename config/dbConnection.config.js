// Importing the essentials
const mongoose = require("mongoose");

// Defining function to connect the MongoDB
const dbConnection = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Database connected");
    }
    catch (err) {
        console.log(err);
        process.exit(1);
    }
};

// Exporting dbConnection
module.exports = dbConnection;