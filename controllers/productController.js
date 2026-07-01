const {
  addProduct,
  addProductsBulk,
  getAllProducts,
  getProductById,
  updateProduct,
  deleteProduct,
  deleteProductsBulk,
} = require("../services/productService");
const {
  validateAddProductBody,
  validateAddProductsBulkBody,
  validateUpdateProductBody,
  validateBulkDeleteBody,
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

async function updateProductController(req, res) {
  try {
    const validationError = validateProductIdParam(req.params.id);

    if (validationError) {
      return res.status(400).json({ success: false, message: validationError });
    }

    const bodyValidationError = validateUpdateProductBody(req.body);

    if (bodyValidationError) {
      return res.status(400).json({ success: false, message: bodyValidationError });
    }

    const product = await updateProduct(Number(req.params.id), req.body);

    return res.status(200).json({
      success: true,
      message: "Product updated successfully",
      product,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Something went wrong",
    });
  }
}

async function deleteProductController(req, res) {
  try {
    const validationError = validateProductIdParam(req.params.id);

    if (validationError) {
      return res.status(400).json({ success: false, message: validationError });
    }

    const product = await deleteProduct(Number(req.params.id));

    return res.status(200).json({
      success: true,
      message: "Product deleted successfully",
      product,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Something went wrong",
    });
  }
}

async function deleteProductsBulkController(req, res) {
  try {
    const { ids } = req.body;
    const validationError = validateBulkDeleteBody({ ids });

    if (validationError) {
      return res.status(400).json({ success: false, message: validationError });
    }

    const result = await deleteProductsBulk({ ids });

    return res.status(200).json({
      success: true,
      message: "Products deleted successfully",
      ...result,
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
  updateProductController,
  deleteProductController,
  deleteProductsBulkController,
};
