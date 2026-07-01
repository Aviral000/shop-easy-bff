const {
  addProduct,
  addProductsBulk,
  getAllProducts,
  getProductById,
} = require("../services/productService");
const {
  validateAddProductBody,
  validateAddProductsBulkBody,
  validateProductIdParam,
} = require("../validate/productValidator");

async function addProductController(req, res) {
  try {
    const validationError = validateAddProductBody(req.body);

    if (validationError) {
      return res.status(400).json({ success: false, message: validationError });
    }

    const product = await addProduct(req.body);

    return res.status(201).json({
      success: true,
      message: "Product added successfully",
      product,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Something went wrong",
    });
  }
}

async function addProductsBulkController(req, res) {
  try {
    const { products } = req.body;
    const validationError = validateAddProductsBulkBody({ products });

    if (validationError) {
      return res.status(400).json({ success: false, message: validationError });
    }

    const createdProducts = await addProductsBulk({ products });

    return res.status(201).json({
      success: true,
      message: "Products added successfully",
      count: createdProducts.length,
      products: createdProducts,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Something went wrong",
    });
  }
}

async function getAllProductsController(req, res) {
  try {
    const products = await getAllProducts();

    return res.status(200).json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Something went wrong",
    });
  }
}

async function getProductByIdController(req, res) {
  try {
    const validationError = validateProductIdParam(req.params.id);

    if (validationError) {
      return res.status(400).json({ success: false, message: validationError });
    }

    const product = await getProductById(Number(req.params.id));

    return res.status(200).json({
      success: true,
      product,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Something went wrong",
    });
  }
}

module.exports = {
  addProductController,
  addProductsBulkController,
  getAllProductsController,
  getProductByIdController,
};
