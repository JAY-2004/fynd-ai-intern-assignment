const express = require("express");
const router = express.Router();
const Review = require("../models/Review");
const callLLM = require("../services/llm");

// POST: User submits review
router.post("/", async (req, res) => {
  try {
    const { rating, review } = req.body;

    if (!review || review.trim() === "") {
      return res.status(400).json({ error: "Review cannot be empty" });
    }

    const llmOutput = await callLLM(review, rating);

    let parsed;
    try {
      parsed = JSON.parse(llmOutput);
    } catch {
      parsed = {
        userResponse: "Thank you for your feedback.",
        summary: "Could not auto-summarize.",
        action: "Manual review required.",
      };
    }

    const saved = await Review.create({
      rating,
      review,
      aiResponse: parsed.userResponse,
      aiSummary: parsed.summary,
      aiAction: parsed.action,
    });

    res.json({
      status: "success",
      aiResponse: saved.aiResponse,
    });
  } catch (err) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

// GET: Admin fetches all reviews
router.get("/", async (req, res) => {
  const reviews = await Review.find().sort({ createdAt: -1 });
  res.json(reviews);
});

module.exports = router;
