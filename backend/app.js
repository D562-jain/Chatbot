const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();
const port = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Simple in-memory storage for chat history (use database in production)
let chatHistory = [];

// Groq API integration
const Groq = require("groq-sdk");
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

// Health check endpoint
app.get("/", (req, res) => {
  res.json({ message: "Groq Chatbot API is running!" });
});

// Chat endpoint
app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    // Add user message to history
    chatHistory.push({ role: "user", content: message });

    // Get response from Groq
    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content:
            "You are a helpful and friendly assistant. Provide clear and concise responses.",
        },
        ...chatHistory,
      ],
      model: "llama-3.3-70b-versatile", // You can change this model
      temperature: 0.7,
      max_tokens: 1024,
      stream: false,
    });

    const assistantMessage =
      completion.choices[0]?.message?.content || "No response generated";

    // Add assistant response to history
    chatHistory.push({ role: "assistant", content: assistantMessage });

    // Keep only last 20 messages to prevent memory issues
    if (chatHistory.length > 20) {
      chatHistory = chatHistory.slice(-20);
    }

    res.json({
      response: assistantMessage,
      messageId: Date.now(),
    });
  } catch (error) {
    console.error("Error:", error);
    res.status(500).json({
      error: "Failed to process message",
      details: error.message,
    });
  }
});

// Clear chat history endpoint
app.post("/api/clear", (req, res) => {
  chatHistory = [];
  res.json({ message: "Chat history cleared" });
});

// Get chat history endpoint
app.get("/api/history", (req, res) => {
  res.json({ history: chatHistory });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
