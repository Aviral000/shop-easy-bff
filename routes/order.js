const express = require("express");
const {
  placeOrderController,
  getOrderHistoryController,
} = require("../controllers/orderController");
const { authenticateToken } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", authenticateToken, placeOrderController);
router.get("/", authenticateToken, getOrderHistoryController);

module.exports = router;
