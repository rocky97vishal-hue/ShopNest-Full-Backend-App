// Importing essentials
const productModel = require("../models/product.model");

// Defining essential functions
const getAllProducts = async () => {
  return await productModel.find();
};

const getProductById = async (id) => {
  const product = await productModel.findById(id);
  if (!product) {
    const error = new Error("Product not found");
    error.statusCode = 404;
    throw error;
  }
  return product;
};

const getProductByCategory = async (data = {}) => {
  const filter = {};
  const category = data?.category;
  // if(allowed_categories.includes(category)){
  // const error = new Error("Invalid category");
  // error.statusCode = 404;
  // throw error;
  // }
  if (typeof category === 'string' && category.trim() !== '') {
    filter.category = category.trim();
  }
  const found = await productModel.find(filter).sort({ createdAt: -1 });

  if (found.length === 0) {
    return {
      data: [],
      message: "Not found for the given category."
    }
  }

  return found;
};


const getProductsByMaxPrice = async (data = {}) => {
  const maxiPrice = data?.maxprice;

  if (maxiPrice === undefined || maxiPrice === null || maxiPrice === '') {
    const error = new Error('MaxPrice is required');
    error.statusCode = 400;
    throw error;
  }

  const maxPrice = Number(maxiPrice);

  if (typeof maxiPrice === 'boolean' || maxPrice < 0) {
    const error = new Error('Invalid MaxPrice');
    error.statusCode = 400;
    throw error;
  }

  return await productModel.find({ price: { $lte: maxPrice } }).sort({ price: 1 });
};


const createProduct = async (data) => {
  return await productModel.create(data);
};

const updateProduct = async (id, data) => {
  return await productModel.findByIdAndUpdate(
    id, data, { new: true, runValidators: true }
  );
};

const deleteProduct = async (id) => {
  return await productModel.findByIdAndDelete(id);
};

// Exporting essentials
module.exports = {
  getAllProducts, getProductById, getProductByCategory, getProductsByMaxPrice, createProduct, updateProduct, deleteProduct
};