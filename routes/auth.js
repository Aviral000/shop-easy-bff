const express = require("express");
const {
  signupController,
  loginController,
  getLoggedInUserController,
  getAllUsersController,
} = require("../controllers/authController");
const { authenticateToken } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/signup", signupController);
router.post("/login", loginController);
router.get("/me", authenticateToken, getLoggedInUserController);
router.get("/users", authenticateToken, getAllUsersController);

module.exports = router;
