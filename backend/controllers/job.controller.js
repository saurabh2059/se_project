const Job = require("../models/job.model");

exports.createJob = async (req, res) => {
  const job = await Job.create({
    ...req.body,
    postedBy: req.user.id
  });

  res.json(job);
};

exports.getJobs = async (req, res) => {
  const jobs = await Job.find().populate("postedBy", "name email");
  res.json(jobs);
};
