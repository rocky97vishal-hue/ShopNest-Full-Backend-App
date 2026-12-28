// Importing essentials
const express = require("express");
const router = express.Router();
const productController = require("../controllers/product.controller");
const authMiddleware = require("../middlewares/authZ.middleware");

// API routes
router.get("/", authMiddleware("seller", "customer"), productController.getAllProducts);
router.get("/:id", authMiddleware("seller", "customer"), productController.getProductById);
router.get("/category/cat", authMiddleware("seller", "customer"), productController.getProductByCategory);
router.get("/price/maxprice", authMiddleware("seller", "customer"), productController.getProductsByMaxPrice);
router.post("/", authMiddleware("seller"), productController.createProduct);
router.put("/:id", authMiddleware("seller"), productController.updateProduct);
router.delete("/:id", authMiddleware("seller"), productController.deleteProduct);

// Exporting the essentials
module.exports = router;