
// export default App;
// import React, { useState } from "react";
// import axios from "axios";  // Import axios for API requests
// import "./Dashboard.css";

// function App() {
//   const [activeTab, setActiveTab] = useState("profile");

//   return (
//     <div className="container">
//       <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '10px' }}>
//         <button className="logout-btn" onClick={() => alert("Logged out!")}>
//           Logout
//         </button>
//       </div>

//       <div className="tabs">
//         <button className={activeTab === "profile" ? "active" : ""} onClick={() => setActiveTab("profile")}>
//           Candidate Profile
//         </button>
//         <button className={activeTab === "resume" ? "active" : ""} onClick={() => setActiveTab("resume")}>
//           Build Resume
//         </button>
//         <button className={activeTab === "viewResume" ? "active" : ""} onClick={() => setActiveTab("viewResume")}>
//           View Resume
//         </button>
//         <button className={activeTab === "jobs" ? "active" : ""} onClick={() => setActiveTab("jobs")}>
//           Job Opportunities
//         </button>
//         <button className={activeTab === "track" ? "active" : ""} onClick={() => setActiveTab("track")}>
//           Track Applications
//         </button>
//       </div>

//       <div className="content">
//         {activeTab === "profile" && <CandidateForm />}
//         {activeTab === "resume" && <BuildResume />}
//         {activeTab === "viewResume" && <ViewResume />}
//         {activeTab === "jobs" && <JobOpportunities />}
//         {activeTab === "track" && <TrackApplications />}
//       </div>
//     </div>
//   );
// }

// function CandidateForm() {
//   const [formData, setFormData] = useState({
//     fullName: "",
//     email: "",
//     phone: "",
//     linkedin: "",
//     aadharPdf: null,
//   });

//   const handleChange = (e) => {
//     const { name, value, files } = e.target;
//     if (name === "aadharPdf") {
//       setFormData({ ...formData, aadharPdf: files[0] });
//     } else {
//       setFormData({ ...formData, [name]: value });
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const formDataToSend = new FormData();
//     formDataToSend.append("c_mail", formData.email);
//     formDataToSend.append("full_name", formData.fullName);
//     formDataToSend.append("phone_no", formData.phone);
//     formDataToSend.append("linkedin_url", formData.linkedin);
//     formDataToSend.append("aadharPdf", formData.aadharPdf);

//     try {
//       const response = await axios.post("http://localhost:3000/candidate/profile", formDataToSend, {
//         headers: {
//           "Content-Type": "multipart/form-data",
//         },
//       });

//       if (response.data.success) {
//         alert(response.data.message);  // Show success message from backend
//       } else {
//         alert(response.data.message);  // Show error message from backend
//       }
//     } catch (error) {
//       console.error("❌ Error submitting profile:", error);
//       alert("❌ Error submitting profile!");
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} className="form">
//       <h2>Candidate Profile</h2>
//       <div className="form-group">
//         <label>Full Name:</label>
//         <input
//           name="fullName"
//           type="text"
//           value={formData.fullName}
//           onChange={handleChange}
//           required
//         />
//       </div>
//       <div className="form-group">
//         <label>Email:</label>
//         <input
//           name="email"
//           type="email"
//           value={formData.email}
//           onChange={handleChange}
//           required
//         />
//       </div>
//       <div className="form-group">
//         <label>Phone:</label>
//         <input
//           name="phone"
//           type="tel"
//           value={formData.phone}
//           onChange={handleChange}
//           required
//         />
//       </div>
//       <div className="form-group">
//         <label>LinkedIn URL:</label>
//         <input
//           name="linkedin"
//           type="url"
//           value={formData.linkedin}
//           onChange={handleChange}
//           required
//         />
//       </div>
//       <div className="form-group">
//         <label>Aadhar PDF:</label>
//         <input
//           name="aadharPdf"
//           type="file"
//           accept="application/pdf"
//           onChange={handleChange}
//           required
//         />
//       </div>
//       <button type="submit" className="submit-btn">Submit</button>
//     </form>
//   );
// }

// function BuildResume() {
//   const [resumeData, setResumeData] = useState({
//     education: "",
//     skills: "",
//     experience: "",
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setResumeData({ ...resumeData, [name]: value });
//   };

//   const handleBuildResume = (e) => {
//     e.preventDefault();
//     alert("Resume built successfully! Preview your resume.");
//   };

//   return (
//     <form onSubmit={handleBuildResume} className="form">
//       <h2>Build Resume</h2>
//       <div className="form-group">
//         <label>Education:</label>
//         <textarea
//           name="education"
//           value={resumeData.education}
//           onChange={handleChange}
//           required
//         />
//       </div>
//       <div className="form-group">
//         <label>Skills:</label>
//         <textarea
//           name="skills"
//           value={resumeData.skills}
//           onChange={handleChange}
//           required
//         />
//       </div>
//       <div className="form-group">
//         <label>Experience:</label>
//         <textarea
//           name="experience"
//           value={resumeData.experience}
//           onChange={handleChange}
//           required
//         />
//       </div>
//       <button type="submit" className="submit-btn">Build Resume</button>
//     </form>
//   );
// }

// function ViewResume() {
//   return (
//     <div className="resume-preview">
//       <h2>Resume Preview</h2>
//       <p>Your resume will be displayed here once you build it.</p>
//     </div>
//   );
// }

// function JobOpportunities() {
//   const jobs = [
//     {
//       title: "Frontend Developer",
//       company: "Adobe",
//       location: "San Jose, CA",
//       description:
//         "Join Adobe to build cutting-edge UI components for creative software. React and JavaScript skills required.",
//     },
//     {
//       title: "Backend Developer",
//       company: "Netflix",
//       location: "Los Gatos, CA",
//       description:
//         "Help Netflix scale its backend services and improve data processing. Experience with Node.js and AWS is essential.",
//     },
//   ];

//   return (
//     <div className="jobs">
//       {jobs.map((job, index) => (
//         <div className="job-card" key={index}>
//           <h3>{job.title}</h3>
//           <p><strong>Company:</strong> {job.company}</p>
//           <p><strong>Location:</strong> {job.location}</p>
//           <p>{job.description}</p>
//           <button className="apply-now-btn">Apply Now</button>
//         </div>
//       ))}
//     </div>
//   );
// }

// function TrackApplications() {
//   const applications = [
//     {
//       jobTitle: "UI/UX Designer",
//       company: "Spotify",
//       status: "Shortlisted",
//     },
//     {
//       jobTitle: "Product Manager",
//       company: "Microsoft",
//       status: "Rejected",
//     },
//     {
//       jobTitle: "Data Analyst",
//       company: "Uber",
//       status: "Interview Scheduled",
//     },
//   ];

//   return (
//     <div className="track-applications">
//       {applications.map((app, index) => (
//         <div className="track-card" key={index}>
//           <h4>{app.jobTitle} - {app.company}</h4>
//           <p>Status: <strong>{app.status}</strong></p>
//         </div>
//       ))}
//     </div>
//   );
// }


//neeche waala working
// import React, { useState } from "react";
// import axios from "axios";
// import "./Dashboard.css";

// function App() {
//   const [activeTab, setActiveTab] = useState("profile");

//   return (
//     <div className="container">
//       {/* Logout Button */}
//       <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '10px' }}>
//         <button
//           className="logout-btn"
//           onClick={async () => {
//             try {
//               const response = await axios.post("http://localhost:3000/logout", {}, { withCredentials: true });

//               if (response.data.success) {
//                 window.location.href = "/login/candidate"; // Redirect to login page
//               } else {
//                 alert(response.data.message);
//               }
//             } catch (error) {
//               console.error("❌ Error logging out:", error);
//               alert("❌ Error logging out!");
//             }
//           }}
//         >
//           Logout
//         </button>
//       </div>

//       {/* Tab Navigation */}
//       <div className="tabs">
//         <button className={activeTab === "profile" ? "active" : ""} onClick={() => setActiveTab("profile")}>
//           Candidate Profile
//         </button>
//         <button className={activeTab === "resume" ? "active" : ""} onClick={() => setActiveTab("resume")}>
//           Build Resume
//         </button>
//         <button className={activeTab === "viewResume" ? "active" : ""} onClick={() => setActiveTab("viewResume")}>
//           View Resume
//         </button>
//         <button className={activeTab === "jobs" ? "active" : ""} onClick={() => setActiveTab("jobs")}>
//           Job Opportunities
//         </button>
//         <button className={activeTab === "track" ? "active" : ""} onClick={() => setActiveTab("track")}>
//           Track Applications
//         </button>
//       </div>

//       {/* Content Area */}
//       <div className="content">
//         {activeTab === "profile" && <CandidateForm />}
//         {activeTab === "resume" && <BuildResume />}
//         {activeTab === "viewResume" && <ViewResume />}
//         {activeTab === "jobs" && <JobOpportunities />}
//         {activeTab === "track" && <TrackApplications />}
//       </div>
//     </div>
//   );
// }

// function CandidateForm() {
//   const [formData, setFormData] = useState({
//     fullName: "",
//     email: "",
//     phone: "",
//     linkedin: "",
//     aadharPdf: null,
//   });

//   const handleChange = (e) => {
//     const { name, value, files } = e.target;
//     if (name === "aadharPdf") {
//       setFormData({ ...formData, aadharPdf: files[0] });
//     } else {
//       setFormData({ ...formData, [name]: value });
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const formDataToSend = new FormData();
//     formDataToSend.append("full_name", formData.fullName);
//     formDataToSend.append("c_mail", formData.email);
//     formDataToSend.append("phone_no", formData.phone);
//     formDataToSend.append("linkedin_url", formData.linkedin);
//     formDataToSend.append("aadharPdf", formData.aadharPdf);

//     try {
//       const response = await axios.post("http://localhost:3000/candidate/profile", formDataToSend, {
//         headers: {
//           "Content-Type": "multipart/form-data",
//         },
//         withCredentials: true, // Ensure session cookie is included in the request
//       });

//       if (response.data.success) {
//         alert(response.data.message);
//       } else {
//         alert(response.data.message);
//       }
//     } catch (error) {
//       console.error("Error submitting profile:", error);
//       alert("Error submitting profile!");
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} className="form">
//       <h2>Candidate Profile</h2>
//       <div className="form-group">
//         <label>Full Name:</label>
//         <input
//           name="fullName"
//           type="text"
//           value={formData.fullName}
//           onChange={handleChange}
//           required
//         />
//       </div>
//       <div className="form-group">
//         <label>Email:</label>
//         <input
//           name="email"
//           type="email"
//           value={formData.email}
//           onChange={handleChange}
//           required
//         />
//       </div>
//       <div className="form-group">
//         <label>Phone:</label>
//         <input
//           name="phone"
//           type="tel"
//           value={formData.phone}
//           onChange={handleChange}
//           required
//         />
//       </div>
//       <div className="form-group">
//         <label>LinkedIn URL:</label>
//         <input
//           name="linkedin"
//           type="url"
//           value={formData.linkedin}
//           onChange={handleChange}
//           required
//         />
//       </div>
//       <div className="form-group">
//         <label>Aadhar PDF:</label>
//         <input
//           name="aadharPdf"
//           type="file"
//           accept="application/pdf"
//           onChange={handleChange}
//           required
//         />
//       </div>
//       <button type="submit" className="submit-btn">Submit</button>
//     </form>
//   );
// }

// function BuildResume() {
//   const [resumeData, setResumeData] = useState({
//     education: "",
//     skills: "",
//     experience: "",
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setResumeData({ ...resumeData, [name]: value });
//   };

//   const handleBuildResume = async (e) => {
//     e.preventDefault();

//     if (!resumeData.education || !resumeData.skills || !resumeData.experience) {
//       alert("Please fill in all fields!");
//       return;
//     }

//     try {
//       const response = await axios.post("http://localhost:3000/candidate/resume", {
//         education: resumeData.education,
//         skills: resumeData.skills,
//         experience: resumeData.experience,
//       }, { withCredentials: true });

//       if (response.data.success) {
//         alert("Resume built and saved successfully!");
//       } else {
//         alert(response.data.message);
//       }
//     } catch (error) {
//       console.error("Error submitting resume:", error);
//       alert("Error submitting resume!");
//     }
//   };

//   return (
//     <form onSubmit={handleBuildResume} className="form">
//       <h2>Build Resume</h2>
//       <div className="form-group">
//         <label>Education:</label>
//         <textarea
//           name="education"
//           value={resumeData.education}
//           onChange={handleChange}
//           required
//         />
//       </div>
//       <div className="form-group">
//         <label>Skills:</label>
//         <textarea
//           name="skills"
//           value={resumeData.skills}
//           onChange={handleChange}
//           required
//         />
//       </div>
//       <div className="form-group">
//         <label>Experience:</label>
//         <textarea
//           name="experience"
//           value={resumeData.experience}
//           onChange={handleChange}
//           required
//         />
//       </div>
//       <button type="submit" className="submit-btn">Build Resume</button>
//     </form>
//   );
// }

// function ViewResume() {
//   return (
//     <div className="resume-preview">
//       <h2>Resume Preview</h2>
//       <p>Your resume will be displayed here once you build it.</p>
//     </div>
//   );
// }

// function JobOpportunities() {
//   const jobs = [
//     {
//       title: "Frontend Developer",
//       company: "Adobe",
//       location: "San Jose, CA",
//       description:
//         "Join Adobe to build cutting-edge UI components for creative software. React and JavaScript skills required.",
//     },
//     {
//       title: "Backend Developer",
//       company: "Netflix",
//       location: "Los Gatos, CA",
//       description:
//         "Help Netflix scale its backend services and improve data processing. Experience with Node.js and AWS is essential.",
//     },
//   ];

//   return (
//     <div className="jobs">
//       {jobs.map((job, index) => (
//         <div className="job-card" key={index}>
//           <h3>{job.title}</h3>
//           <p><strong>Company:</strong> {job.company}</p>
//           <p><strong>Location:</strong> {job.location}</p>
//           <p>{job.description}</p>
//           <button className="apply-now-btn">Apply Now</button>
//         </div>
//       ))}
//     </div>
//   );
// }

// function TrackApplications() {
//   const applications = [
//     {
//       jobTitle: "UI/UX Designer",
//       company: "Spotify",
//       status: "Shortlisted",
//     },
//     {
//       jobTitle: "Product Manager",
//       company: "Microsoft",
//       status: "Rejected",
//     },
//     {
//       jobTitle: "Data Analyst",
//       company: "Uber",
//       status: "Interview Scheduled",
//     },
//   ];

//   return (
//     <div className="track-applications">
//       {applications.map((app, index) => (
//         <div className="track-card" key={index}>
//           <h4>{app.jobTitle} - {app.company}</h4>
//           <p>Status: <strong>{app.status}</strong></p>
//         </div>
//       ))}
//     </div>
//   );
// }
// export default App;



//mine
// import React, { useState } from "react";
// import axios from "axios";
// import "./Dashboard.css";

// function App() {
//   const [activeTab, setActiveTab] = useState("profile");

//   return (
//     <div className="container">
//       {/* Logout Button */}
//       <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '10px' }}>
//         <button
//           className="logout-btn"
//           onClick={async () => {
//             try {
//               const response = await axios.post("http://localhost:3000/logout", {}, { withCredentials: true });

//               if (response.data.success) {
//                 window.location.href = "/login/candidate"; // Redirect to login page
//               } else {
//                 alert(response.data.message);
//               }
//             } catch (error) {
//               console.error("❌ Error logging out:", error);
//               alert("❌ Error logging out!");
//             }
//           }}
//         >
//           Logout
//         </button>
//       </div>

//       {/* Tab Navigation */}
//       <div className="tabs">
//         <button className={activeTab === "profile" ? "active" : ""} onClick={() => setActiveTab("profile")}>
//           Candidate Profile
//         </button>
//         <button className={activeTab === "resume" ? "active" : ""} onClick={() => setActiveTab("resume")}>
//           Build Resume
//         </button>
//         <button className={activeTab === "viewResume" ? "active" : ""} onClick={() => setActiveTab("viewResume")}>
//           View Resume
//         </button>
//         <button className={activeTab === "jobs" ? "active" : ""} onClick={() => setActiveTab("jobs")}>
//           Job Opportunities
//         </button>
//         <button className={activeTab === "track" ? "active" : ""} onClick={() => setActiveTab("track")}>
//           Track Applications
//         </button>
//       </div>

//       {/* Content Area */}
//       <div className="content">
//         {activeTab === "profile" && <CandidateForm />}
//         {activeTab === "resume" && <BuildResume />}
//         {activeTab === "viewResume" && <ViewResume />}
//         {activeTab === "jobs" && <JobOpportunities />}
//         {activeTab === "track" && <TrackApplications />}
//       </div>
//     </div>
//   );
// }

// function CandidateForm() {
//   const [formData, setFormData] = useState({
//     fullName: "",
//     email: "",
//     phone: "",
//     linkedin: "",
//     aadharPdf: null,
//   });

//   const handleChange = (e) => {
//     const { name, value, files } = e.target;
//     if (name === "aadharPdf") {
//       setFormData({ ...formData, aadharPdf: files[0] });
//     } else {
//       setFormData({ ...formData, [name]: value });
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const formDataToSend = new FormData();
//     formDataToSend.append("full_name", formData.fullName);
//     formDataToSend.append("c_mail", formData.email);
//     formDataToSend.append("phone_no", formData.phone);
//     formDataToSend.append("linkedin_url", formData.linkedin);
//     formDataToSend.append("aadharPdf", formData.aadharPdf);

//     try {
//       const response = await axios.post("http://localhost:3000/candidate/profile", formDataToSend, {
//         headers: {
//           "Content-Type": "multipart/form-data",
//         },
//         withCredentials: true, // Ensure session cookie is included in the request
//       });

//       if (response.data.success) {
//         alert(response.data.message);
//       } else {
//         alert(response.data.message);
//       }
//     } catch (error) {
//       console.error("Error submitting profile:", error);
//       alert("Error submitting profile!");
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} className="form">
//       <h2>Candidate Profile</h2>
//       <div className="form-group">
//         <label>Full Name:</label>
//         <input
//           name="fullName"
//           type="text"
//           value={formData.fullName}
//           onChange={handleChange}
//           required
//         />
//       </div>
//       <div className="form-group">
//         <label>Email:</label>
//         <input
//           name="email"
//           type="email"
//           value={formData.email}
//           onChange={handleChange}
//           required
//         />
//       </div>
//       <div className="form-group">
//         <label>Phone:</label>
//         <input
//           name="phone"
//           type="tel"
//           value={formData.phone}
//           onChange={handleChange}
//           required
//         />
//       </div>
//       <div className="form-group">
//         <label>LinkedIn URL:</label>
//         <input
//           name="linkedin"
//           type="url"
//           value={formData.linkedin}
//           onChange={handleChange}
//           required
//         />
//       </div>
//       <div className="form-group">
//         <label>Aadhar PDF:</label>
//         <input
//           name="aadharPdf"
//           type="file"
//           accept="application/pdf"
//           onChange={handleChange}
//           required
//         />
//       </div>
//       <button type="submit" className="submit-btn">Submit</button>
//     </form>
//   );
// }

// function BuildResume() {
//   const [resumeData, setResumeData] = useState({
//     education: "",
//     skills: "",
//     experience: "",
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setResumeData({ ...resumeData, [name]: value });
//   };

//   const handleBuildResume = async (e) => {
//     e.preventDefault();

//     if (!resumeData.education || !resumeData.skills || !resumeData.experience) {
//       alert("Please fill in all fields!");
//       return;
//     }

//     try {
//       const response = await axios.post("http://localhost:3000/candidate/resume", {
//         education: resumeData.education,
//         skills: resumeData.skills,
//         experience: resumeData.experience,
//       }, { withCredentials: true });

//       if (response.data.success) {
//         alert("Resume built and saved successfully!");
//       } else {
//         alert(response.data.message);
//       }
//     } catch (error) {
//       console.error("Error submitting resume:", error);
//       alert("Error submitting resume!");
//     }
//   };

//   return (
//     <form onSubmit={handleBuildResume} className="form">
//       <h2>Build Resume</h2>
//       <div className="form-group">
//         <label>Education:</label>
//         <textarea
//           name="education"
//           value={resumeData.education}
//           onChange={handleChange}
//           required
//         />
//       </div>
//       <div className="form-group">
//         <label>Skills:</label>
//         <textarea
//           name="skills"
//           value={resumeData.skills}
//           onChange={handleChange}
//           required
//         />
//       </div>
//       <div className="form-group">
//         <label>Experience:</label>
//         <textarea
//           name="experience"
//           value={resumeData.experience}
//           onChange={handleChange}
//           required
//         />
//       </div>
//       <button type="submit" className="submit-btn">Build Resume</button>
//     </form>
//   );
// }

// function ViewResume() {
//   return (
//     <div className="resume-preview">
//       <h2>Resume Preview</h2>
//       <p>Your resume will be displayed here once you build it.</p>
//     </div>
//   );
// }

// function JobOpportunities() {
//   const jobs = [
//     {
//       title: "Frontend Developer",
//       company: "Adobe",
//       location: "San Jose, CA",
//       description:
//         "Join Adobe to build cutting-edge UI components for creative software. React and JavaScript skills required.",
//     },
//     {
//       title: "Backend Developer",
//       company: "Netflix",
//       location: "Los Gatos, CA",
//       description:
//         "Help Netflix scale its backend services and improve data processing. Experience with Node.js and AWS is essential.",
//     },
//   ];

//   return (
//     <div className="jobs">
//       {jobs.map((job, index) => (
//         <div className="job-card" key={index}>
//           <h3>{job.title}</h3>
//           <p><strong>Company:</strong> {job.company}</p>
//           <p><strong>Location:</strong> {job.location}</p>
//           <p>{job.description}</p>
//           <button className="apply-now-btn">Apply Now</button>
//         </div>
//       ))}
//     </div>
//   );
// }

// function TrackApplications() {
//   const applications = [
//     {
//       jobTitle: "UI/UX Designer",
//       company: "Spotify",
//       status: "Shortlisted",
//     },
//     {
//       jobTitle: "Product Manager",
//       company: "Microsoft",
//       status: "Rejected",
//     },
//     {
//       jobTitle: "Data Analyst",
//       company: "Uber",
//       status: "Interview Scheduled",
//     },
//   ];

//   return (
//     <div className="track-applications">
//       {applications.map((app, index) => (
//         <div className="track-card" key={index}>
//           <h4>{app.jobTitle} - {app.company}</h4>
//           <p>Status: <strong>{app.status}</strong></p>
//         </div>
//       ))}
//     </div>
//   );
// }
// export default App;


//dailog
import React, { useState } from "react";
import axios from "axios";
import "./Dashboard.css";
import DownloadResumeDialog from "./DownloadResumeDialog.js";

function App() {
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <div className="container">
      {/* Logout Button */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '10px' }}>
        <button
          className="logout-btn"
          onClick={async () => {
            try {
              const response = await axios.post("http://localhost:3000/logout", {}, { withCredentials: true });

              if (response.data.success) {
                window.location.href = "/login/candidate"; // Redirect to login page
              } else {
                alert(response.data.message);
              }
            } catch (error) {
              console.error("❌ Error logging out:", error);
              alert("❌ Error logging out!");
            }
          }}
        >
          Logout
        </button>
      </div>

      {/* Tab Navigation */}
      <div className="tabs">
        <button className={activeTab === "profile" ? "active" : ""} onClick={() => setActiveTab("profile")}>
          Candidate Profile
        </button>
        <button className={activeTab === "resume" ? "active" : ""} onClick={() => setActiveTab("resume")}>
          Build Resume
        </button>
        <button className={activeTab === "viewResume" ? "active" : ""} onClick={() => setActiveTab("viewResume")}>
          View Resume
        </button>
        <button className={activeTab === "jobs" ? "active" : ""} onClick={() => setActiveTab("jobs")}>
          Job Opportunities
        </button>
        <button className={activeTab === "track" ? "active" : ""} onClick={() => setActiveTab("track")}>
          Track Applications
        </button>
      </div>

      {/* Content Area */}
      <div className="content">
        {activeTab === "profile" && <CandidateForm />}
        {activeTab === "resume" && <BuildResume />}
        {activeTab === "viewResume" && <ViewResume />}
        {activeTab === "jobs" && <JobOpportunities />}
        {activeTab === "track" && <TrackApplications />}
      </div>
    </div>
  );
}

function CandidateForm() {
  const [formData, setFormData] = useState({
    fullName: "",
   // email: "",
    phone: "",
    linkedin: "",
    aadharPdf: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "aadharPdf") {
      setFormData({ ...formData, aadharPdf: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formDataToSend = new FormData();
    formDataToSend.append("full_name", formData.fullName);
    //formDataToSend.append("c_mail", formData.email);
    formDataToSend.append("phone_no", formData.phone);
    formDataToSend.append("linkedin_url", formData.linkedin);
    formDataToSend.append("aadharPdf", formData.aadharPdf);

    try {
      const response = await axios.post("http://localhost:3000/candidate/profile", formDataToSend, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
        withCredentials: true, // Ensure session cookie is included in the request
      });

      if (response.data.success) {
        alert(response.data.message);
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      console.error("Error submitting profile:", error);
      alert("Error submitting profile!");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="form">
      <h2>Candidate Profile</h2>
      <div className="form-group">
        <label>Full Name:</label>
        <input
          name="fullName"
          type="text"
          value={formData.fullName}
          onChange={handleChange}
          required
        />
      </div>
      {/* <div className="form-group">
        <label>Email:</label>
        <input
          name="email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
      </div> */}
      <div className="form-group">
        <label>Phone:</label>
        <input
          name="phone"
          type="tel"
          value={formData.phone}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-group">
        <label>LinkedIn URL:</label>
        <input
          name="linkedin"
          type="url"
          value={formData.linkedin}
          onChange={handleChange}
          required
        />
      </div>
      <div className="form-group">
        <label>Aadhar PDF:</label>
        <input
          name="aadharPdf"
          type="file"
          accept="application/pdf"
          onChange={handleChange}
          required
        />
      </div>
      <button type="submit" className="submit-btn">Submit</button>
    </form>
  );
}
const BuildResume = () => {
  const [resumeData, setResumeData] = useState({
    education: "",
    skills: "",
    experience: "",
  });
  const [loading, setLoading] = useState(false); // Loading state
  const [openDialog, setOpenDialog] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setResumeData({ ...resumeData, [name]: value });
  };

  const handleBuildResume = async (e) => {
    e.preventDefault();

    if (!resumeData.education || !resumeData.skills || !resumeData.experience) {
      alert("Please fill in all fields!");
      return;
    }

    setLoading(true); // Start loading

    try {
      const response = await axios.post("http://localhost:3000/candidate/resume", {
        education: resumeData.education,
        skills: resumeData.skills,
        experience: resumeData.experience,
      }, { withCredentials: true });

      setLoading(false); // Stop loading

      if (response.data.success) {
        alert("Resume built and saved successfully!");
        setOpenDialog(true); // Open the dialog to download the resume
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      setLoading(false); // Stop loading
      console.error("Error submitting resume:", error);
      alert("Error submitting resume!");
    }
  };

  return (
    <div>
      <form onSubmit={handleBuildResume} className="form">
        <h2>Build Resume</h2>
        <div className="form-group">
          <label>Education:</label>
          <textarea
            name="education"
            value={resumeData.education}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Skills:</label>
          <textarea
            name="skills"
            value={resumeData.skills}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Experience:</label>
          <textarea
            name="experience"
            value={resumeData.experience}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit" className="submit-btn" disabled={loading}>
          {loading ? "Building Resume..." : "Build Resume"}
        </button>
      </form>

      {/* Download Resume Dialog */}
      <DownloadResumeDialog open={openDialog} onClose={() => setOpenDialog(false)} />
    </div>
  );
};



function ViewResume() {
  return (
    <div className="resume-preview">
      <h2>Resume Preview</h2>
      <p>Your resume will be displayed here once you build it.</p>
    </div>
  );
}

function JobOpportunities() {
  const jobs = [
    {
      title: "Frontend Developer",
      company: "Adobe",
      location: "San Jose, CA",
      description:
        "Join Adobe to build cutting-edge UI components for creative software. React and JavaScript skills required.",
    },
    {
      title: "Backend Developer",
      company: "Netflix",
      location: "Los Gatos, CA",
      description:
        "Help Netflix scale its backend services and improve data processing. Experience with Node.js and AWS is essential.",
    },
  ];

  return (
    <div className="jobs">
      {jobs.map((job, index) => (
        <div className="job-card" key={index}>
          <h3>{job.title}</h3>
          <p><strong>Company:</strong> {job.company}</p>
          <p><strong>Location:</strong> {job.location}</p>
          <p>{job.description}</p>
          <button className="apply-now-btn">Apply Now</button>
        </div>
      ))}
    </div>
  );
}

function TrackApplications() {
  const applications = [
    {
      jobTitle: "UI/UX Designer",
      company: "Spotify",
      status: "Shortlisted",
    },
    {
      jobTitle: "Product Manager",
      company: "Microsoft",
      status: "Rejected",
    },
    {
      jobTitle: "Data Analyst",
      company: "Uber",
      status: "Interview Scheduled",
    },
  ];

  return (
    <div className="track-applications">
      {applications.map((app, index) => (
        <div className="track-card" key={index}>
          <h4>{app.jobTitle} - {app.company}</h4>
          <p>Status: <strong>{app.status}</strong></p>
        </div>
      ))}
    </div>
  );
}
export default App;
