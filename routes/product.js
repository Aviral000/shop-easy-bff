const express = require("express");
const {
  addProductController,
  addProductsBulkController,
  getAllProductsController,
  getProductByIdController,
} = require("../controllers/productController");
const { authenticateToken } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/", getAllProductsController);
router.get("/:id", getProductByIdController);
router.post("/bulk", authenticateToken, addProductsBulkController);
router.post("/", authenticateToken, addProductController);

module.exports = router;
