const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./db/db.config");

const authRoutes = require("./routes/auth.routes");
const jobRoutes = require("./routes/job.routes");
const applicationRoutes = require("./routes/application.routes");

const app = express();
app.use(cors());
app.use(express.json());

// Database Connection
connectDB();

// Routes

app.use("/api/auth", authRoutes);
app.use("/api/jobs", jobRoutes);
app.use("/api/applications", applicationRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
