function validateAuthBody({ name, email, password }, requireName) {
  if (requireName && !name?.trim()) {
    return "Name is required";
  }

  if (!email?.trim()) {
    return "Email is required";
  }

  if (!password?.trim()) {
    return "Password is required";
  }

  if (password.length < 6) {
    return "Password must be at least 6 characters";
  }

  return null;
}

function validateSignupBody({ name, email, password }) {
  return validateAuthBody({ name, email, password }, true);
}

function validateLoginBody({ email, password }) {
  return validateAuthBody({ email, password }, false);
}

module.exports = {
  validateSignupBody,
  validateLoginBody,
};
