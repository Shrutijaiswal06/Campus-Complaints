const express = require("express");
const router = express.Router();
const complaintsController = require("../controllers/complaints.controller");
const authMiddleware = require("../middlewares/auth.middleware");
const multer = require("multer");

const storage = multer.memoryStorage();
const upload = multer({ storage }); // store file in memory

// Create a complaint with optional file upload
router.post(
  "/",
  authMiddleware,
  upload.single("file"), // handle file upload here
  complaintsController.createComplaint
);

// Get all complaints (public)
router.get("/", complaintsController.getComplaints);

// Get single complaint by ID (public)
router.get("/:id", complaintsController.getComplaintById);

// Delete complaint (only creator or admin)
router.delete("/:id", authMiddleware, complaintsController.deleteComplaint);

// Update complaint status (admin only)
router.put("/:id/status", authMiddleware, complaintsController.updateComplaintStatus);

// 🔒 Auth required for voting
router.put("/:id/same-problem", authMiddleware, complaintsController.incrementSameProblem);


module.exports = router;
