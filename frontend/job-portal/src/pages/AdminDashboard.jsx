import React, { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

const AdminDashboard = () => {
  const [jobs, setJobs] = useState([]);
  const [newJob, setNewJob] = useState({
    title: "",
    company: "",
    location: "",
    description: "",
    salary:"",
  });
  const navigate = useNavigate();

  // Fetch all jobs
  const fetchJobs = async () => {
    try {
      const res = await API.get("/jobs"); // backend should check admin role
      setJobs(res.data);
      console.log(res.data)
    } catch (err) {
      console.error(err);
      alert("Failed to fetch jobs.");
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  // Handle form input changes
  const handleChange = (e) => {
    setNewJob({ ...newJob, [e.target.name]: e.target.value });
  };

  // Submit new job
  const handleAddJob = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/jobs/create", newJob);
      alert("Job added successfully!");
      setJobs([...jobs, res.data]); // update job list
      setNewJob({ title: "", company: "", location: "", description: "",salary:"" }); // reset form
    } catch (err) {
      console.error(err);
      alert("Failed to add job.");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard</h1>
      <button
        onClick={logout}
        className="bg-red-500 text-white px-4 py-2 rounded mb-4"
      >
        Logout
      </button>

      {/* Add Job Form */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Add New Job</h2>
        <form onSubmit={handleAddJob} className="space-y-2">
          <input
            type="text"
            name="title"
            placeholder="Job Title"
            value={newJob.title}
            onChange={handleChange}
            className="border p-2 w-full"
            required
          />
          <input
            type="text"
            name="company"
            placeholder="Company"
            value={newJob.company}
            onChange={handleChange}
            className="border p-2 w-full"
            required
          />
          <input
            type="text"
            name="location"
            placeholder="Location"
            value={newJob.location}
            onChange={handleChange}
            className="border p-2 w-full"
            required
          />
          <input
            type="number"
            name="salary"
            placeholder="Salary"
            value={newJob.salary}
            onChange={handleChange}
            className="border p-2 w-full"
            required
          />

          <textarea
            name="description"
            placeholder="Job Description"
            value={newJob.description}
            onChange={handleChange}
            className="border p-2 w-full"
            required
          ></textarea>
          <button
            type="submit"
            className="bg-green-500 text-white px-4 py-2 rounded"
          >
            Add Job
          </button>
        </form>
      </div>

      {/* Jobs Table */}
      <h2 className="text-xl font-semibold mb-2">All Jobs</h2>
      {jobs.length === 0 ? (
        <p>No jobs found.</p>
      ) : (
        <table className="border-collapse border border-gray-300 w-full">
          <thead>
            <tr className="bg-gray-200">
              <th className="border border-gray-300 p-2">Title</th>
              <th className="border border-gray-300 p-2">Company</th>
              <th className="border border-gray-300 p-2">Location</th>
              <th className="border border-gray-300 p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job._id}>
                
                <td className="border border-gray-300 p-2">{job.title}</td>
                <td className="border border-gray-300 p-2">{job.company}</td>
                <td className="border border-gray-300 p-2">{job.location}</td>
                <td className="border border-gray-300 p-2">
                  <button className="bg-blue-500 text-white px-2 py-1 mr-2 rounded">
                    Edit
                  </button>
                  <button className="bg-red-500 text-white px-2 py-1 rounded">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default AdminDashboard;
