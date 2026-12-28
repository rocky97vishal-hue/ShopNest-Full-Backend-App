//Importing essentials
const orderModel = require("../models/order.model");

// Defining essential functions
const getAllOrders = async (data = {}) => {
    filter = {};
    if (data.status) {
        filter.status = data.status;
    }
    return await orderModel.find(filter)
        .populate("userId", "username email")
        .sort({ createdAt: -1 });
};

const getUserOrders = async (userId) => {
    return await orderModel.find({ userId }).sort({ createdAt: -1 });
};

const createOrder = async (data) => {
    if (!data.items || !data.items.length === 0) {
        const error = new Error("No items added");
        error.statusCode = 400;
        throw error;
    }
    return await orderModel.create(data);
};

const updateOrder = async (id, status) => {
    const order = await orderModel.findByIdAndUpdate(
        id,
        status,
        { new: true, runValidators: true }
    )

    // if(!order){
    // const error = new Error("No items added");
    // error.statusCode = 404;
    // throw error;
    // }

    return order;
};

const deleteOrder = async (id) => {
    const order = await orderModel.findByIdAndDelete(id);

    // if(!order){
    // const error = new Error("No items added");
    // error.statusCode = 404;
    // throw error;
    // }

    return order;
};

// Exporting essentials
module.exports = {
    getAllOrders, getUserOrders, createOrder, updateOrder, deleteOrder
};
