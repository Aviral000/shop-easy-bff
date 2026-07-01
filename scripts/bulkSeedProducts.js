require("dotenv").config({ path: ".env.local" });

const bulkPayload = require("../data/bulkProductsPayload.json");

const BASE_URL = process.env.API_BASE_URL || `http://localhost:${process.env.PORT || 5001}`;
const EMAIL = process.env.SEED_EMAIL || "bulk-seed@test.com";
const PASSWORD = process.env.SEED_PASSWORD || "password123";

async function getAuthToken() {
  const loginRes = await fetch(`${BASE_URL}/api/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: EMAIL, password: PASSWORD }),
  });

  const loginData = await loginRes.json();

  if (loginRes.ok) {
    return loginData.token;
  }

  const signupRes = await fetch(`${BASE_URL}/api/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Bulk Seed User",
      email: EMAIL,
      password: PASSWORD,
    }),
  });

  const signupData = await signupRes.json();

  if (!signupRes.ok) {
    throw new Error(signupData.message || "Failed to create seed user");
  }

  const retryLogin = await fetch(`${BASE_URL}/api/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: EMAIL, password: PASSWORD }),
  });

  const retryData = await retryLogin.json();

  if (!retryLogin.ok) {
    throw new Error(retryData.message || "Failed to login seed user");
  }

  return retryData.token;
}

async function bulkSeedProducts() {
  const token = await getAuthToken();

  const response = await fetch(`${BASE_URL}/api/products/bulk`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(bulkPayload),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Bulk product seed failed");
  }

  console.log(`Bulk seed successful: ${data.count} products added`);
}

bulkSeedProducts().catch((error) => {
  console.error("Bulk seed failed:", error.message);
  process.exit(1);
});
