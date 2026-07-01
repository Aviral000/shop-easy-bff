const express = require("express");
const {
  addProductController,
  addProductsBulkController,
  getAllProductsController,
  getProductByIdController,
  updateProductController,
  deleteProductController,
  deleteProductsBulkController,
} = require("../controllers/productController");
const { authenticateToken } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getAllProductsController);
router.get("/:id", getProductByIdController);
router.post("/bulk", authenticateToken, addProductsBulkController);
router.delete("/bulk", authenticateToken, deleteProductsBulkController);
router.post("/", authenticateToken, addProductController);
router.put("/:id", authenticateToken, updateProductController);
router.delete("/:id", authenticateToken, deleteProductController);

module.exports = router;
