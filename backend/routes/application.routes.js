const router = require("express").Router();
const {
  applyForJob,
  getApplicationsByUser,
  getApplicationsForEmployer,
  deleteApplication
} = require("../controllers/application.controller");

const auth = require("../middlewares/auth.middleware");

// Apply for a job
router.post("/apply", auth, applyForJob);

// Get all applications of the logged-in job seeker
router.get("/my-applications", auth, getApplicationsByUser);

// Get applications for employer (applications submitted to employer's jobs)
router.get("/employer/applications", auth, getApplicationsForEmployer);

// Delete an application (optional)
router.delete("/:id", auth, deleteApplication);

module.exports = router;
