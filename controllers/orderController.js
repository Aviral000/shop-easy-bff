const { placeOrder, getOrderHistory } = require("../services/orderService");
const { validatePlaceOrderBody } = require("../validate/orderValidator");

async function placeOrderController(req, res) {
  try {
    const { products } = req.body;
    const validationError = validatePlaceOrderBody({ products });

    if (validationError) {
      return res.status(400).json({ success: false, message: validationError });
    }

    const order = await placeOrder({
      userId: req.user.userId,
      products,
    });

    return res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Something went wrong",
    });
  }
}

async function getOrderHistoryController(req, res) {
  try {
    const orders = await getOrderHistory(req.user.userId);

    return res.status(200).json({
      success: true,
      count: orders.length,
      orders,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Something went wrong",
    });
  }
}

module.exports = {
  placeOrderController,
  getOrderHistoryController,
};
