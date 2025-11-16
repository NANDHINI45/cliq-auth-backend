const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const speakeasy = require("speakeasy");

const app = express();
app.use(bodyParser.json());
app.use(cors());

// Test endpoint
app.get("/", (req, res) => {
  res.send("Cliq Authenticator backend running");
});

// POST /generate-totp
app.post("/generate-totp", (req, res) => {
  const { secret } = req.body;

  if (!secret) {
    return res.status(400).json({ error: "Secret is required" });
  }

  try {
    const token = speakeasy.totp({
      secret,
      encoding: "base32",
      digits: 6,
      step: 30,
    });

    const remaining = 30 - (Math.floor(Date.now() / 1000) % 30);

    res.json({
      token,
      valid_for_seconds: remaining,
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to generate TOTP" });
  }
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
