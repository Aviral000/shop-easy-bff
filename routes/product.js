const express = require("express");
const {
  addProductController,
  addProductsBulkController,
} = require("../controllers/productController");
const { authenticateToken } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/bulk", authenticateToken, addProductsBulkController);
router.post("/", authenticateToken, addProductController);

module.exports = router;
