// Importing the essentials
const productService = require("../services/product.service");

// Defining the needed functions
const getAllProducts = async (req, res, next) => {
    try {
        const products = await productService.getAllProducts(req.user.id);
        res.status(200).json({
            data: products
        })
    }
    catch (err) {
        next(err);
    }
};

const getProductById = async (req, res, next) => {
    try {
        const products = await productService.getProductById(req.params.id);
        res.status(200).json({
            data: products
        })
    }
    catch (err) {
        next(err);
    }
};

const getProductByCategory = async (req, res, next) => {
    try {
        const products = await productService.getProductByCategory({ category: req.query.category });
        res.status(200).json({
            data: products
        })
    }
    catch (err) {
        next(err);
    }
};

const getProductsByMaxPrice = async (req, res, next) => {
    try {
        const products = await productService.getProductsByMaxPrice({ maxprice: req.query.maxprice });
        res.status(200).json({
            data: products
        })
    }
    catch (err) {
        next(err);
    }
};

const createProduct = async (req, res, next) => {
    try {

        const product = await productService.createProduct(req.body);
        res.status(200).json({
            message: "Product created",
            data: product
        });
    }
    catch (err) {
        next(err);
    }
};


const updateProduct = async (req, res, next) => {
    try {

        const product = await productService.updateProduct(req.params.id, req.body);
        if (!product) {
            res.status(404).json({
                message: "Product not found"
            })
        }
        res.status(200).json({
            message: "Product updated",
            data: product
        });

    }
    catch (err) {
        next(err);
    }
};


const deleteProduct = async (req, res, next) => {
    try {
        const product = await productService.deleteProduct(req.params.id);
        if (!product) {
            res.status(404).json({
                message: "Product not found"
            })
        }
        res.status(200).json({
            message: "Product deleted"
        });
    }
    catch (err) {
        next(err);
    }
};

// Exporting the essential functions
module.exports = {
    getAllProducts, getProductById, getProductByCategory, getProductsByMaxPrice, createProduct, updateProduct, deleteProduct
};
