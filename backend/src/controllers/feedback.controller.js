const Feedback=require("../models/feedback.model.js");

async function createFeedback(req, res) {
  try {
    const { message } = req.body;
    if (!message.trim()) {
      return res.status(400).json({ message: "Feedback message is required" });
    }

    const feedback = await Feedback.create({
      user: req.user?._id,
      message,
    });

    res.status(201).json({ message: "Feedback submitted successfully", feedback });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Something went wrong" });
  }
}

async function getAllFeedbacks(req, res) {
  try {
    // Fetch all feedbacks from the database
    const feedbacks = await Feedback.find(); // simple query, no populate
    res.status(200).json(feedbacks);
  } catch (err) {
    console.error("Error fetching feedbacks:", err);
    res.status(500).json({ message: "Failed to fetch feedbacks" });
  }
}

module.exports={
    createFeedback,
    getAllFeedbacks,
}
