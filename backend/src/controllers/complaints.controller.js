const Complaint = require("../models/complaint.model");
const uploadFile = require("../service/storage.service");

async function createComplaint(req, res) {
  try {
    console.log("req.body:", req.body);
    console.log("req.file:", req.file);

    const { title, description } = req.body;
    let fileUrl = null;

    if (req.file) {
      const uploadResponse = await uploadFile(req.file.buffer, req.file.originalname);
      fileUrl = uploadResponse.url;
    }

    const complaint = await Complaint.create({
      title,
      description,
      file: fileUrl,
      createdBy: req.user ? req.user.id : null,
    });

    res.status(201).json({ message: "Complaint created successfully", complaint });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Something went wrong" });
  }
}

async function getComplaints(req, res) {
  try {
    const complaints = await Complaint.find().populate("createdBy", "name email");
    res.status(200).json(complaints);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Something went wrong" });
  }
}

async function getComplaintById(req, res) {
  try {
    const complaint = await Complaint.findById(req.params.id).populate("createdBy", "name email");
    if (!complaint) return res.status(404).json({ message: "Complaint not found" });
    res.status(200).json(complaint);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Something went wrong" });
  }
}

async function deleteComplaint(req, res) {
  try {
    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) return res.status(404).json({ message: "Complaint not found" });

    if (!req.user || (req.user.id != complaint.createdBy && !req.user.isAdmin)) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    await complaint.deleteOne();
    res.status(200).json({ message: "Complaint deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Something went wrong" });
  }
}

async function updateComplaintStatus(req, res) {
  try {
    if (!req.user || !req.user.isAdmin) return res.status(403).json({ message: "Unauthorized" });

    const { status } = req.body;
    const complaint = await Complaint.findByIdAndUpdate(req.params.id, { status }, { new: true });
    if (!complaint) return res.status(404).json({ message: "Complaint not found" });

    res.status(200).json({ message: "Status updated", complaint });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Something went wrong" });
  }
}

//Count changes
async function incrementSameProblem(req, res) {
  try {
    if (!req.user) return res.status(401).json({ message: "Login required" });

    const complaint = await Complaint.findById(req.params.id);
    if (!complaint) return res.status(404).json({ message: "Complaint not found" });

    // ✅ Only allow one vote per user
    if (complaint.votedBy.includes(req.user.id)) {
      return res.status(400).json({ message: "You already voted" });
    }

    complaint.votes = (complaint.votes || 0) + 1;
    complaint.votedBy.push(req.user.id); // ✅ track user
    await complaint.save();

    res.status(200).json({ message: "Vote added", complaint });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Something went wrong" });
  }
}



module.exports = {
  createComplaint,
  getComplaints,
  getComplaintById,
  deleteComplaint,
  updateComplaintStatus,
  incrementSameProblem,
};
