const express=require("express")
const { createFeedback, getAllFeedbacks } = require("../controllers/feedback.controller.js");
const authMiddleware=require("../middlewares/auth.middleware.js");

const router = express.Router();

// any logged-in user can submit
router.post("/", authMiddleware, createFeedback);

// only admin can view all feedbacks (optional)
router.get("/", authMiddleware, getAllFeedbacks);

module.exports=router;
