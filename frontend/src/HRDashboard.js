import React, { useState, useEffect } from 'react';
import './HRDashboard.css';

function HRDashboard({ user }) {
  const [activeTab, setActiveTab] = useState('allJobs');

  const [jobs, setJobs] = useState([]);
  useEffect(() => {
  fetchJobs();
}, []);

const fetchJobs = async () => {
  try {
    const res = await fetch("http://localhost:3000/hr/jobs", {
      credentials: "include"
    });
    const data = await res.json();
    setJobs(data);
  } catch (err) {
    console.error("Error fetching jobs:", err);
  }
};
const removeJob = async (id) => {
  try {
    await fetch(`http://localhost:3000/hr/delete-job/${id}`, {
      method: "DELETE",
      credentials: "include"
    });

    setJobs(jobs.filter(job => job.job_id !== id));
  } catch (err) {
    console.error(err);
  }
};
  const [shortlisted, setShortlisted] = useState([]);

  const [newJob, setNewJob] = useState({
    title: '',
    company: '',
    location: '',
    description: ''
  });

  const addJob = async (e) => {
  e.preventDefault();

  try {
    const res = await fetch("http://localhost:3000/hr/add-job", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      credentials: "include",
      body: JSON.stringify(newJob)
    });

    const data = await res.json();

    if (data.success) {
      alert("Job added successfully!");
      fetchJobs(); 
      setNewJob({
        title: '',
        company: '',
        location: '',
        description: ''
      });
    } else {
      alert("Failed to add job");
    }

  } catch (err) {
    console.error(err);
  }
};
  return (
    <div className="container">

      {/* Profile */}
      <div className="profile-container">
        <div style={{ fontSize: "24px" }}>👤</div>
        <h3>{user?.email}</h3>
      </div>

      {/* Tabs */}
      <div>
        {['allJobs', 'addJob', 'removeJob', 'shortlisted'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={activeTab === tab ? "active" : ""}
          >
            {tab === "allJobs" && "All Jobs"}
            {tab === "addJob" && "Add Job"}
            {tab === "removeJob" && "Remove Job"}
            {tab === "shortlisted" && "Shortlisted"}
          </button>
        ))}
      </div>

      {/* All Jobs */}
      {activeTab === 'allJobs' && (
        <div>
          {jobs.length === 0 ? (
            <p>No jobs added yet</p>
          ) : (
            jobs.map(job => (
             <div key={job.job_id} className="job-container">
  <div className="job-details">
    <h3>{job.title}</h3>
    <p><strong>Company:</strong> {job.Company_Name}</p>
    <p><strong>Location:</strong> {job.location}</p>
    <h3>{job.job_title}</h3>
    <p>{job.description}</p>
  </div>
</div>
            ))
          )}
        </div>
      )}

      {/* Add Job */}
      {activeTab === 'addJob' && (
        <form onSubmit={addJob} className="add-job-form">
          <input
            placeholder="Title"
            value={newJob.title}
            onChange={e => setNewJob({ ...newJob, title: e.target.value })}
            required
          />
          <input
            placeholder="Company"
            value={newJob.company}
            onChange={e => setNewJob({ ...newJob, company: e.target.value })}
            required
          />
          <input
            placeholder="Location"
            value={newJob.location}
            onChange={e => setNewJob({ ...newJob, location: e.target.value })}
            required
          />
          <input
            placeholder="Description"
            value={newJob.description}
            onChange={e => setNewJob({ ...newJob, description: e.target.value })}
            required
          />
          <button type="submit">Add Job</button>
        </form>
      )}

      {/* Remove Job */}
      {activeTab === 'removeJob' && (
  <div>
    {jobs.length === 0 ? (
      <p>No jobs to delete</p>
    ) : (
      jobs.map(job => (
        <div key={job.job_id} className="job-container">
          <div className="job-details">
            <h3>{job.job_title}</h3>
            <p><strong>Company:</strong> {job.Company_Name}</p>
            <p><strong>Location:</strong> {job.location}</p>
            <p>{job.skills_required}</p>
          </div>

          <button
            className="delete-btn"
            onClick={() => removeJob(job.job_id)}
          >
            Delete
          </button>
        </div>
      ))
    )}
  </div>
)}
      {/* Shortlisted */}
      {activeTab === 'shortlisted' && (
        <div>
          <h3>No shortlisted candidates yet</h3>
        </div>
      )}

    </div>
  );
}

export default HRDashboard;