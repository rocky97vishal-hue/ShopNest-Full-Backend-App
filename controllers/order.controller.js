// Importing the essentials
const orderService = require("../services/order.service");

// Defining the needed functions
const getallOrders = async (req, res, next) => {
    try {
        const orders = await orderService.getAllOrders();
        res.status(200).json({
            data: orders
        })
    }
    catch (err) {
        next(err);
    }
};

const getuserOrders = async (req, res, next) => {
    try {
        const orders = await orderService.getUserOrders(req.user.id);
        res.status(200).json({
            data: orders
        })
    }
    catch (err) {
        next(err);
    }
};

const createOrders = async (req, res, next) => {
    try {

        const order = await orderService.createOrder(req.body);
        res.status(200).json({
            message: "order created",
            data: order
        });
    }
    catch (err) {
        next(err);
    }
};


const updateOrders = async (req, res, next) => {
    try {

        const order = await orderService.updateOrder(req.params.id, req.body);
        if (!order) {
            res.status(404).json({
                message: "order not found"
            })
        }
        res.status(200).json({
            message: "order updated",
            data: order
        });

    }
    catch (err) {
        next(err);
    }
};


const deleteOrders = async (req, res, next) => {
    try {
        const order = await orderService.deleteOrder(req.params.id);
        if (!order) {
            res.status(404).json({
                message: "order not found"
            })
        }
        res.status(200).json({
            message: "order deleted"
        });
    }
    catch (err) {
        next(err);
    }
};

// Exporting the essential functions
module.exports = {
    getallOrders, getuserOrders, createOrders, updateOrders, deleteOrders
};
