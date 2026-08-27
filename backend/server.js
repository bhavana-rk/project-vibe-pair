const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

dotenv.config({ path: path.join(__dirname, ".env") });

const app = express();
const port = process.env.PORT || 3000;
const model = "openai/gpt-4o-mini";

app.use(cors());
app.use(express.json());

app.post("/chat", async (req, res) => {
  const { messages } = req.body || {};

  if (!Array.isArray(messages) || messages.length === 0) {
    return res
      .status(400)
      .json({ error: "messages must be a non-empty array" });
  }

  if (!process.env.OPENROUTER_API_KEY) {
    return res
      .status(500)
      .json({ error: "OPENROUTER_API_KEY is not configured" });
  }

  try {
    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer": process.env.FRONTEND_URL || "http://localhost:3000",
          "X-Title": "Developer Confessions Chat",
        },
        body: JSON.stringify({ model, messages }),
      },
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(response.status).json({
        error: data.error?.message || "OpenRouter request failed",
      });
    }

    const message = data.choices?.[0]?.message;
    if (!message?.content) {
      return res.status(502).json({ error: "OpenRouter returned no message" });
    }

    return res.json({ message });
  } catch (error) {
    console.error("Chat request failed:", error);
    return res.status(500).json({ error: "Unable to reach the AI provider" });
  }
});

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.listen(port, () => {
  console.log(`Chat backend running on port ${port}`);
});
