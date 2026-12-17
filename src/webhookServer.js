const express = require("express");
const cors = require("cors");
const morgan = require("morgan");
const fs = require("fs").promises;
const path = require("path");

const app = express();

// Enable CORS for all routes
app.use(cors());
app.use(express.json());
app.use(morgan("combined"));

// Create logs directory
const logsDir = path.join(__dirname, "logs");
fs.mkdir(logsDir, { recursive: true }).catch(console.error);

// Webhook endpoint
app.post("/webhook", async (req, res) => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] Received webhook:`, req.body);

  try {
    // Log the webhook data
    await fs.appendFile(
      path.join(logsDir, "webhook.log"),
      `${timestamp} - ${JSON.stringify(req.body)}\n`
    );

    res.json({
      success: true,
      message: "Webhook received successfully",
      timestamp,
    });
  } catch (error) {
    console.error("Error processing webhook:", error);
    res.status(500).json({
      success: false,
      message: "Error processing webhook",
      error: error.message,
    });
  }
});

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({
    status: "healthy",
    timestamp: new Date().toISOString(),
    user: "maintainer",
  });
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Webhook server running on port ${PORT}`);
});
