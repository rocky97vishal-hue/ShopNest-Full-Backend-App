// Importing the essentials
const mongoose = require("mongoose");
// Defining product model
const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    category: {
        type: String,
        required: true
    },
    quantity: {
        type: Number,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    stock: {
        type: String,
        required: true
    },

});

const product = mongoose.model("products", productSchema);
// Exporting model
module.exports = product;