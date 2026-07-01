const Product = require("../models/Product");
const seedProducts = require("../data/seedProducts");

function createError(message, statusCode) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

function toProductResponse(product) {
  return {
    id: product.id,
    title: product.title,
    price: product.price,
    description: product.description,
    category: product.category,
    image: product.image,
    rating: product.rating,
  };
}

function normalizeProduct(product) {
  return {
    id: product.id,
    title: product.title.trim(),
    price: product.price,
    description: product.description || "",
    category: product.category || "",
    image: product.image || "",
    rating: {
      rate: product.rating.rate,
      count: product.rating.count,
    },
  };
}

function findDuplicateIds(products) {
  const seen = new Set();
  const duplicates = new Set();

  for (const product of products) {
    if (seen.has(product.id)) {
      duplicates.add(product.id);
    } else {
      seen.add(product.id);
    }
  }

  return [...duplicates];
}

async function ensureNoExistingProducts(ids) {
  const existingProducts = await Product.find({ id: { $in: ids } }).select("id");
  const existingIds = existingProducts.map((product) => product.id);

  if (existingIds.length > 0) {
    throw createError(
      `Products with ids already exist: ${existingIds.join(", ")}`,
      409
    );
  }
}

async function addProduct(product) {
  const normalizedProduct = normalizeProduct(product);
  await ensureNoExistingProducts([normalizedProduct.id]);

  const createdProduct = await Product.create(normalizedProduct);
  return toProductResponse(createdProduct);
}

async function addProductsBulk({ products }) {
  const normalizedProducts = products.map(normalizeProduct);
  const duplicateIds = findDuplicateIds(normalizedProducts);

  if (duplicateIds.length > 0) {
    throw createError(
      `Duplicate product ids in request: ${duplicateIds.join(", ")}`,
      400
    );
  }

  const ids = normalizedProducts.map((product) => product.id);
  await ensureNoExistingProducts(ids);

  const createdProducts = await Product.insertMany(normalizedProducts);
  return createdProducts.map(toProductResponse);
}

async function getAllProducts() {
  const products = await Product.find().sort({ id: 1 });
  return products.map(toProductResponse);
}

async function getProductById(productId) {
  const product = await Product.findOne({ id: productId });

  if (!product) {
    throw createError("Product not found", 404);
  }

  return toProductResponse(product);
}

async function seedProductsIfEmpty() {
  const count = await Product.countDocuments();

  if (count > 0) {
    return;
  }

  const normalizedProducts = seedProducts.map(normalizeProduct);
  await Product.insertMany(normalizedProducts);
  console.log(`Seeded ${normalizedProducts.length} products`);
}

module.exports = {
  addProduct,
  addProductsBulk,
  getAllProducts,
  getProductById,
  seedProductsIfEmpty,
};
