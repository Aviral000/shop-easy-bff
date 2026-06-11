require("dotenv").config({ path: ".env.local" });

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/auth");
const orderRoutes = require("./routes/order");

const app = express();
const PORT = process.env.PORT;

app.use(
  cors({
    origin: "*",
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  })
);
app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Shop Easy BFF API is running",
    endpoints: {
      signup: "POST /api/signup",
      login: "POST /api/login",
      me: "GET /api/me",
      users: "GET /api/users",
      placeOrder: "POST /api/orders",
      orderHistory: "GET /api/orders",
    },
  });
});

app.use("/api", authRoutes);
app.use("/api/orders", orderRoutes);

app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

async function startServer() {
  try {
    await connectDB();

    app.listen(PORT, () => {
      console.log(`Shop Easy BFF API running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  }
}

startServer();
