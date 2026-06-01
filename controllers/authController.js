const {
  signup,
  login,
  getLoggedInUser,
  getAllUsers,
} = require("../services/authService");
const {
  validateSignupBody,
  validateLoginBody,
} = require("../validate/authValidator");

async function signupController(req, res) {
  try {
    const { name, email, password } = req.body;
    const validationError = validateSignupBody({ name, email, password });

    if (validationError) {
      return res.status(400).json({ success: false, message: validationError });
    }

    const user = await signup({
      name: name.trim(),
      email,
      password,
    });

    return res.status(201).json({
      success: true,
      message: "Account created successfully",
      user,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Something went wrong",
    });
  }
}

async function loginController(req, res) {
  try {
    const { email, password } = req.body;
    const validationError = validateLoginBody({ email, password });

    if (validationError) {
      return res.status(400).json({ success: false, message: validationError });
    }

    const { user, token } = await login({ email, password });

    return res.status(200).json({
      success: true,
      message: "Login successful",
      user,
      token,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Something went wrong",
    });
  }
}

async function getLoggedInUserController(req, res) {
  try {
    const user = await getLoggedInUser(req.user.userId);

    return res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Something went wrong",
    });
  }
}

async function getAllUsersController(req, res) {
  try {
    const users = await getAllUsers();

    return res.status(200).json({
      success: true,
      count: users.length,
      users,
    });
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      success: false,
      message: error.message || "Something went wrong",
    });
  }
}

module.exports = {
  signupController,
  loginController,
  getLoggedInUserController,
  getAllUsersController,
};
