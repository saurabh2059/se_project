const Application = require("../models/application.model");
const Job = require("../models/job.model");

// APPLY FOR A JOB
exports.applyForJob = async (req, res) => {
  try {
    const { jobId, resume, coverLetter } = req.body;

    // Check if job exists
    const job = await Job.findById(jobId);
    if (!job) return res.status(404).json({ error: "Job not found" });

    // Prevent duplicate applications
    const existing = await Application.findOne({
      jobId,
      applicantId: req.user.id,
    });

    if (existing)
      return res.status(400).json({ error: "Already applied for this job" });

    const application = await Application.create({
      jobId,
      applicantId: req.user.id,
      resume,
      coverLetter,
    });

    res.json({ message: "Application submitted", application });
  } catch (err) {
    res.status(500).json({ error: "Server error", details: err.message });
  }
};

// GET APPLICATIONS OF LOGGED-IN USER (JOB SEEKER)
exports.getApplicationsByUser = async (req, res) => {
  try {
    const applications = await Application.find({
      applicantId: req.user.id,
    }).populate("jobId", "title company location");

    res.json(applications);
  } catch (err) {
    res.status(500).json({ error: "Server error", details: err.message });
  }
};

// GET APPLICATIONS FOR EMPLOYER (JOBS THEY POSTED)
exports.getApplicationsForEmployer = async (req, res) => {
  try {
    // Step 1: Find all jobs posted by employer
    const jobs = await Job.find({ postedBy: req.user.id }).select("_id");

    // Step 2: Extract job IDs
    const jobIds = jobs.map((job) => job._id);

    // Step 3: Get all applications for these jobs
    const applications = await Application.find({
      jobId: { $in: jobIds },
    })
      .populate("applicantId", "name email")
      .populate("jobId", "title company");

    res.json(applications);
  } catch (err) {
    res.status(500).json({ error: "Server error", details: err.message });
  }
};

// DELETE AN APPLICATION (optional)
exports.deleteApplication = async (req, res) => {
  try {
    const appId = req.params.id;

    const application = await Application.findOne({
      _id: appId,
      applicantId: req.user.id,
    });

    if (!application)
      return res.status(404).json({ error: "Application not found" });

    await Application.findByIdAndDelete(appId);

    res.json({ message: "Application deleted" });
  } catch (err) {
    res.status(500).json({ error: "Server error", details: err.message });
  }
};
