const router = require("express").Router();
const { createJob, getJobs } = require("../controllers/job.controller");
const auth = require("../middlewares/auth.middleware");

router.post("/create", createJob); 
router.get("/", getJobs);

module.exports = router;
