function validateProduct(product, index) {
  const prefix = index === undefined ? "product" : `products[${index}]`;

  if (!product || typeof product !== "object") {
    return `${prefix} must be an object`;
  }

  if (product.id === undefined || product.id === null) {
    return `${prefix}.id is required`;
  }

  if (!Number.isInteger(product.id) || product.id < 1) {
    return `${prefix}.id must be a positive integer`;
  }

  if (!product.title?.trim()) {
    return `${prefix}.title is required`;
  }

  if (product.price === undefined || product.price === null) {
    return `${prefix}.price is required`;
  }

  if (typeof product.price !== "number" || product.price < 0) {
    return `${prefix}.price must be a non-negative number`;
  }

  if (!product.rating || typeof product.rating !== "object") {
    return `${prefix}.rating is required`;
  }

  if (
    typeof product.rating.rate !== "number" ||
    typeof product.rating.count !== "number"
  ) {
    return `${prefix}.rating must include numeric rate and count`;
  }

  return null;
}

function validateAddProductBody(product) {
  return validateProduct(product);
}

function validateAddProductsBulkBody({ products }) {
  if (!Array.isArray(products) || products.length === 0) {
    return "At least one product is required";
  }

  for (let index = 0; index < products.length; index += 1) {
    const validationError = validateProduct(products[index], index);

    if (validationError) {
      return validationError;
    }
  }

  return null;
}

function validateProductIdParam(id) {
  const productId = Number(id);

  if (!Number.isInteger(productId) || productId < 1) {
    return "Product id must be a positive integer";
  }

  return null;
}

module.exports = {
  validateAddProductBody,
  validateAddProductsBulkBody,
  validateProductIdParam,
};
