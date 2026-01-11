// models/Complaint.js
const mongoose = require("mongoose");

const complaintSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    description: {
      type: String,
      required: true,
    },
    file: {
      type: String, // evidence (local path or cloud URL)
      default: null,
    },
    votes: {
      type: Number,
      default: 0,
    },
    votedBy: {
      type: [mongoose.Schema.Types.ObjectId],
      ref: "ComplaintUser",
      default: [],
    },
    status: {
      type: String,
      enum: ["Pending", "In Progress", "Resolved"],
      default: "Pending",
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "ComplaintUser", // 👈 matches your user model name
      required: false, // complaints stay anonymous
    },
  },
  { timestamps: true }
);

module.exports =  mongoose.model("Complaint", complaintSchema);
