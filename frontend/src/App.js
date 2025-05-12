// import React, { useState } from "react";
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
// import LoginOptions from "./LoginOptions";
// import Login from "./login";
// import HRLogin from "./hrlogin";
// import CandidateDashboard from "./Dashboard";
// import HRDashboard from "./HRDashboard";
// import FileViewer from './FileViewer';

// function App() {
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [user, setUser] = useState(null);

//   const saveProfile = (profileData) => {
//     const formData = new FormData();
//     formData.append("c_mail", profileData.c_mail);
//     formData.append("full_name", profileData.full_name);
//     formData.append("phone_no", profileData.phone_no);
//     formData.append("linkedin_url", profileData.linkedin_url);
//     formData.append("aadharPdf", profileData.aadharPdf);

//     fetch("http://localhost:3001/candidate/profile", {
//       method: "POST",
//       body: formData,
//     })
//       .then((res) => res.json())
//       .then((data) => {
//         if (data.success) {
//           alert("Profile saved successfully!");
//         } else {
//           alert(data.message);
//         }
//       })
//       .catch((err) => {
//         console.error("Error:", err);
//         alert("Failed to save profile.");
//       });
//   };

//   const saveResume = (resumeData) => {
//     fetch("http://localhost:3001/candidate/resume", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify(resumeData),
//     })
//       .then((res) => res.json())
//       .then((data) => {
//         if (data.success) {
//           alert("Resume saved successfully!");
//         } else {
//           alert(data.message);
//         }
//       })
//       .catch((err) => {
//         console.error("Error:", err);
//         alert("Failed to save resume.");
//       });
//   };

//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<LoginOptions />} />
//         <Route path="/login/candidate" element={<Login setIsLoggedIn={setIsLoggedIn} setUser={setUser} />} />
//         <Route path="/login/hr" element={<HRLogin setIsLoggedIn={setIsLoggedIn} setUser={setUser} />} />
//         <Route
//           path="/dashboard"
//           element={
//             isLoggedIn && user?.type === "candidate" ? (
//               <CandidateDashboard user={user} saveProfile={saveProfile} saveResume={saveResume} />
//             ) : (
//               <Navigate to="/" />
//             )
//           }
//         />
//         <Route
//           path="/hr/dashboard"
//           element={
//             isLoggedIn && user?.type === "hr" ? (
//               <HRDashboard user={user} />
//             ) : (
//               <Navigate to="/" />
//             )
//           }
//         />
//         <Route path="*" element={<Navigate to="/" />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;
// import React, { useState, useEffect } from "react";
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
// import LoginOptions from "./LoginOptions";
// import Login from "./login";
// import HRLogin from "./hrlogin";
// import CandidateDashboard from "./Dashboard";
// import HRDashboard from "./HRDashboard";
// import FileViewer from './FileViewer';

// function App() {
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [user, setUser] = useState(null);

//   // Check session on page load
//   useEffect(() => {
//     const checkSession = async () => {
//       const res = await fetch("http://localhost:3001/session", { credentials: "include" });
//       const data = await res.json();
//       if (data.success) {
//         setIsLoggedIn(true);
//         setUser(data.user);
//       }
//     };
//     checkSession();
//   }, []);

//   // Save profile data
//   const saveProfile = (profileData) => {
//     const formData = new FormData();
//     formData.append("c_mail", profileData.c_mail || user?.c_mail);
//     formData.append("full_name", profileData.full_name);
//     formData.append("phone_no", profileData.phone_no);
//     formData.append("linkedin_url", profileData.linkedin_url);
//     formData.append("aadharPdf", profileData.aadharPdf);

//     fetch("http://localhost:3001/candidate/profile", {
//       method: "POST",
//       body: formData,
//     })
//       .then((res) => res.json())
//       .then((data) => {
//         if (data.success) {
//           alert("Profile saved successfully!");
//         } else {
//           alert(data.message);
//         }
//       })
//       .catch((err) => {
//         console.error("Error:", err);
//         alert("Failed to save profile.");
//       });
//   };

//   // Save resume data with the email from the session
//   const saveResume = (resumeData) => {
//     // Add email to the resumeData from session
//     const formData = new FormData();
//     formData.append("c_mail", user?.c_mail);
//     formData.append("resume_pdf", resumeData.resume_pdf); // Assuming the file is in resumeData.resume_pdf

//     fetch("http://localhost:3001/candidate/resume", {
//       method: "POST",
//       body: formData,
//     })
//       .then((res) => res.json())
//       .then((data) => {
//         if (data.success) {
//           alert("Resume saved successfully!");
//         } else {
//           alert(data.message);
//         }
//       })
//       .catch((err) => {
//         console.error("Error:", err);
//         alert("Failed to save resume.");
//       });
//   };

//   // Handle logout
//   const logout = async () => {
//     const res = await fetch("http://localhost:3001/logout", { method: "POST", credentials: "include" });
//     const data = await res.json();
//     if (data.success) {
//       setIsLoggedIn(false);
//       setUser(null);
//     }
//   };

//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<LoginOptions />} />
//         <Route path="/login/candidate" element={<Login setIsLoggedIn={setIsLoggedIn} setUser={setUser} />} />
//         <Route path="/login/hr" element={<HRLogin setIsLoggedIn={setIsLoggedIn} setUser={setUser} />} />
        
//         {/* Candidate Dashboard */}
//         <Route
//           path="/dashboard"
//           element={
//             isLoggedIn && user?.type === "candidate" ? (
//               <CandidateDashboard user={user} saveProfile={saveProfile} saveResume={saveResume} logout={logout} />
//             ) : (
//               <Navigate to="/" />
//             )
//           }
//         />
        
//         {/* HR Dashboard */}
//         <Route
//           path="/hr/dashboard"
//           element={
//             isLoggedIn && user?.type === "hr" ? (
//               <HRDashboard user={user} />
//             ) : (
//               <Navigate to="/" />
//             )
//           }
//         />
        
//         {/* Default route for invalid paths */}
//         <Route path="*" element={<Navigate to="/" />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;



//neeche waala working
// import React, { useState, useEffect } from "react";
// import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
// import LoginOptions from "./LoginOptions";
// import Login from "./login";
// import HRLogin from "./hrlogin";
// import CandidateDashboard from "./Dashboard";
// import HRDashboard from "./HRDashboard";
// import FileViewer from './FileViewer';
// ;

// function App() {
//   const [isLoggedIn, setIsLoggedIn] = useState(false);
//   const [user, setUser] = useState(null);

//   // Check session on page load
//   useEffect(() => {
//     const checkSession = async () => {
//       const res = await fetch("http://localhost:3000/session", { credentials: "include" });
//       const data = await res.json();
//       if (data.success) {
//         setIsLoggedIn(true);
//         setUser(data.user);
//       }
//     };
//     checkSession();
//   }, []);

//   // Save profile data
//   const saveProfile = (profileData) => {
//     const formData = new FormData();
//     formData.append("c_mail", profileData.c_mail || user?.c_mail);
//     formData.append("full_name", profileData.full_name);
//     formData.append("phone_no", profileData.phone_no);
//     formData.append("linkedin_url", profileData.linkedin_url);
//     formData.append("aadharPdf", profileData.aadharPdf);

//     fetch("http://localhost:3000/candidate/profile", {
//       method: "POST",
//       body: formData,
//     })
//       .then((res) => res.json())
//       .then((data) => {
//         if (data.success) {
//           alert("Profile saved successfully!");
//         } else {
//           alert(data.message);
//         }
//       })
//       .catch((err) => {
//         console.error("Error:", err);
//         alert("Failed to save profile.");
//       });
//   };

//   // Save resume data with the email from the session
//   const saveResume = (resumeData) => {
//     const formData = new FormData();
//     formData.append("c_mail", user?.c_mail);
//     formData.append("resume_pdf", resumeData.resume_pdf);

//     fetch("http://localhost:3000/candidate/resume", {
//       method: "POST",
//       body: formData,
//     })
//       .then((res) => res.json())
//       .then((data) => {
//         if (data.success) {
//           alert("Resume saved successfully!");
//         } else {
//           alert(data.message);
//         }
//       })
//       .catch((err) => {
//         console.error("Error:", err);
//         alert("Failed to save resume.");
//       });
//   };

//   // Handle logout
//   const logout = async () => {
//     const res = await fetch("http://localhost:3000/logout", { method: "POST", credentials: "include" });
//     const data = await res.json();
//     if (data.success) {
//       setIsLoggedIn(false);
//       setUser(null);
//     }
//   };

//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<LoginOptions />} />
//         <Route path="/login/candidate" element={<Login setIsLoggedIn={setIsLoggedIn} setUser={setUser} />} />
//         <Route path="/login/hr" element={<HRLogin setIsLoggedIn={setIsLoggedIn} setUser={setUser} />} />
        
//         {/* Candidate Dashboard */}
//         <Route
//           path="/dashboard"
//           element={
//             isLoggedIn && user?.type === "candidate" ? (
//               <CandidateDashboard user={user} saveProfile={saveProfile} saveResume={saveResume} logout={logout} />
//             ) : (
//               <Navigate to="/login/candidate" />  // Redirect to candidate login if not logged in
//             )
//           }
//         />
        
//         {/* HR Dashboard */}
//         <Route
//           path="/hr/dashboard"
//           element={
//             isLoggedIn && user?.type === "hr" ? (
//               <HRDashboard user={user} />
//             ) : (
//               <Navigate to="/login/hr" />  // Redirect to HR login if not logged in
//             )
//           }
//         />
        
//         {/* Default route for invalid paths */}
//         <Route path="*" element={<Navigate to="/" />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;



//mineimport React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import LoginOptions from "./LoginOptions";
import Login from "./login";
import HRLogin from "./hrlogin";
import CandidateDashboard from "./Dashboard";
import HRDashboard from "./HRDashboard";
import FileViewer from "./FileViewer";
import DownloadResumeDialog from "./DownloadResumeDialog"; // Import dialog
import { Button } from "@mui/material";
import React, { useState, useEffect } from "react";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState(null);
  const [openDialog, setOpenDialog] = useState(false); // State for dialog

  // Check session on initial load
  useEffect(() => {
    const checkSession = async () => {
      try {
        const res = await fetch("http://localhost:3000/session", {
          credentials: "include",
        });
        const data = await res.json();
        if (data.success) {
          setIsLoggedIn(true);
          setUser(data.user);
        }
      } catch (err) {
        console.error("Session check failed:", err);
      }
    };

    checkSession();
  }, []);

  // Save profile data (including Aadhar file)
  const saveProfile = (profileData) => {
    const formData = new FormData();
    formData.append("c_mail", profileData.c_mail || user?.c_mail);
    formData.append("full_name", profileData.full_name);
    formData.append("phone_no", profileData.phone_no);
    formData.append("linkedin_url", profileData.linkedin_url);
    formData.append("aadharPdf", profileData.aadharPdf);

    fetch("http://localhost:3000/candidate/profile", {
      method: "POST",
      body: formData,
      credentials: "include",
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          alert("Profile saved successfully!");
        } else {
          alert(data.message);
        }
      })
      .catch((err) => {
        console.error("Profile save error:", err);
        alert("Failed to save profile.");
      });
  };

  // ✅ Save built resume (education, skills, experience)
  const saveResume = (resumeData) => {
    fetch("http://localhost:3000/candidate/resume", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      credentials: "include",
      body: JSON.stringify({
        education: resumeData.education,
        skills: resumeData.skills,
        experience: resumeData.experience,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          alert("Resume built and saved successfully!");
        } else {
          alert(data.message);
        }
      })
      .catch((err) => {
        console.error("Resume save error:", err);
        alert("Failed to save resume.");
      });
  };

  // Logout function
  const logout = async () => {
    const res = await fetch("http://localhost:3000/logout", {
      method: "POST",
      credentials: "include",
    });
    const data = await res.json();
    if (data.success) {
      setIsLoggedIn(false);
      setUser(null);
    }
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<LoginOptions />} />
        <Route
          path="/login/candidate"
          element={
            <Login setIsLoggedIn={setIsLoggedIn} setUser={setUser} />
          }
        />
        <Route
          path="/login/hr"
          element={<HRLogin setIsLoggedIn={setIsLoggedIn} setUser={setUser} />}
        />

        {/* Candidate Dashboard Route */}
        <Route
          path="/dashboard"
          element={
            isLoggedIn && user?.type === "candidate" ? (
              <CandidateDashboard
                user={user}
                saveProfile={saveProfile}
                saveResume={saveResume}
                logout={logout}
                setOpenDialog={setOpenDialog} // Pass dialog state and function
              />
            ) : (
              <Navigate to="/login/candidate" />
            )
          }
        />

        {/* HR Dashboard Route */}
        <Route
          path="/hr/dashboard"
          element={
            isLoggedIn && user?.type === "hr" ? (
              <HRDashboard user={user} />
            ) : (
              <Navigate to="/login/hr" />
            )
          }
        />

        {/* Invalid path fallback */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>

      {/* Resume download dialog */}
      <DownloadResumeDialog
        open={openDialog}
        onClose={() => setOpenDialog(false)} // Close the dialog
      />
    </Router>
  );
}

export default App;
