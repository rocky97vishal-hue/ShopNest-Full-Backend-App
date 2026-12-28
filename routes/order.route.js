// Importing essentials
const express = require("express");
const router = express.Router();
const orderController = require("../controllers/order.controller");
const authMiddleware = require("../middlewares/authZ.middleware");

// API routes
router.get("/api/orders/all", authMiddleware("seller"), orderController.getallOrders);
router.get("/api/orders/my", authMiddleware("seller", "customer"), orderController.getuserOrders);
router.post("/api/orders", authMiddleware("seller"), orderController.createOrders);
router.put("/api/orders/:id", authMiddleware("seller"), orderController.updateOrders);
router.delete("/api/delete/:id", authMiddleware("seller"), orderController.deleteOrders);

// Exporting the essentials
module.exports = router;