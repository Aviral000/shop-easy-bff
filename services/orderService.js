const Order = require("../models/Order");

function toOrderResponse(order) {
  return {
    orderId: order._id,
    created_at: order.createdAt,
    total_amount: order.total_amount,
    delivery_status: order.delivery_status,
    products: order.products,
  };
}

function toOrderHistoryItem(order) {
  return {
    orderId: order._id,
    date_of_purchase: order.createdAt,
    total: order.total_amount,
    status: order.delivery_status,
    products: order.products,
  };
}

function calculateTotalAmount(products) {
  return products.reduce(
    (total, product) => total + product.price * product.quantity,
    0
  );
}

function normalizeProducts(products) {
  return products.map((product) => ({
    id: product.id,
    title: product.title.trim(),
    price: product.price,
    quantity: product.quantity,
    description: product.description || "",
    category: product.category || "",
    image: product.image || "",
    rating: {
      rate: product.rating.rate,
      count: product.rating.count,
    },
  }));
}

async function placeOrder({ userId, products }) {
  const normalizedProducts = normalizeProducts(products);
  const total_amount = calculateTotalAmount(normalizedProducts);

  const order = await Order.create({
    user: userId,
    total_amount,
    products: normalizedProducts,
  });

  return toOrderResponse(order);
}

async function getOrderHistory(userId) {
  const orders = await Order.find({ user: userId }).sort({ createdAt: -1 });
  return orders.map(toOrderHistoryItem);
}

module.exports = {
  placeOrder,
  getOrderHistory,
};
