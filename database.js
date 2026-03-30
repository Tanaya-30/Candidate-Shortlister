
const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const bcrypt = require("bcryptjs");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const util = require("util");
const session = require("express-session");
const { exec } = require("child_process");


const app = express();

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use(
  cors({
    origin: "http://localhost:3001", // Frontend port
    credentials: true,
  })
);
app.use(express.json());
// Session Configuration
app.use(
  session({
    secret: "b2c839c2f7aeb09d1b86cf5d6f3e8b9a6b2d8e14adcf6e86b2b87be7fece63cd",
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false,
      sameSite: "lax"
     },
     // Change to true with HTTPS
  })
);

// Create uploads directory if not exists
if (!fs.existsSync("uploads")) {
  fs.mkdirSync("uploads");
}

// MySQL connection pool
const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "Tanaya", // Change as needed
  database: "resume",
});

// Promisify query
const query = util.promisify(db.query).bind(db);



// Password utilities
async function encryptPassword(password) {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
}

function isValidPassword(password) {
  const regex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;
  return regex.test(password);
}

// Multer storage setup
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
    cb(null, file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname));
  },
});
const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (path.extname(file.originalname) !== ".pdf") {
      return cb(new Error("Only PDF files are allowed!"));
    }
    cb(null, true);
  },
});

//session
app.get("/session", (req, res) => {
  if (req.session && req.session.user) {
    res.json({ loggedIn: true, user: req.session.user });
  } else {
    res.status(401).json({ loggedIn: false, message: "Not logged in" });
  }
});

// ➤ Candidate Signup/Login
app.post("/candidate/submit", async (req, res) => {
  const { c_name, c_mail, c_pass } = req.body;

  if (!c_mail || !c_pass) {
    return res.status(400).json({ success: false, message: "Email and password are required!" });
  }

  if (!isValidPassword(c_pass)) {
    return res.status(400).json({
      success: false,
      message: "Password must be at least 8 characters with a number and special character.",
    });
  }

  const encryptedPass = await encryptPassword(c_pass);

  if (c_name) {
    try {
      await query("INSERT INTO candid (c_mail, c_name, c_pass) VALUES (?, ?, ?)", [
        c_mail,
        c_name,
        encryptedPass,
      ]);
      res.json({ success: true, message: "Candidate account created!" });
    } catch (err) {
      console.error("Signup Error:", err);
      return res.status(400).json({ success: false, message: "Email already exists!" });
    }
  } else {
    try {
      const result = await query("SELECT * FROM candid WHERE c_mail = ?", [c_mail]);
      if (result.length > 0) {
        const match = await bcrypt.compare(c_pass, result[0].c_pass);
        if (match) {
       req.session.user = {
      email: result[0].c_mail,
    };
          res.json({
            success: true,
            message: "Login successful!",
            user: req.session.user,
            redirect: "/candidate/dashboard",
          });
        } else {
          res.status(401).json({ success: false, message: "Invalid password!" });
        }
      } else {
        res.status(401).json({ success: false, message: "Invalid email!" });
      }
    } catch (err) {
      console.error("Login Error:", err);
      return res.status(500).json({ success: false, message: "Error logging in!" });
    }
  }
});

 // HR Sign Up and Login
app.post("/hr/submit", async (req, res) => {
    const { hr_name, hr_mail, hr_pass, company_name } = req.body;

    if (!hr_mail || !hr_pass) {
        return res.status(400).json({ success: false, message: "⚠️ Email and password are required!" });
    }

    const encryptedPass = await encryptPassword(hr_pass);

    if (hr_name && company_name) {
        // HR Sign Up
        try {
            await query("INSERT INTO company (Name, Email, Password_, Company_Name) VALUES (?, ?, ?, ?)", [hr_name, hr_mail, encryptedPass, company_name]);
            res.json({ success: true, message: "✅ HR account created successfully!" });
        } catch (err) {
            console.error("❌ HR Signup Error:", err);
            return res.status(400).json({ success: false, message: "⚠️ Email already exists!" });
        }
    } else {
        // HR Login
        try {
            const result = await query("SELECT * FROM company WHERE Email = ?", [hr_mail]);
            if (result.length > 0) {
                const match = await bcrypt.compare(hr_pass, result[0].Password_);
               if (match) {

   
    req.session.user = {
        id: result[0].HR_ID,
        email: result[0].Email,
        type: "hr"
    };

    res.json({
        success: true,
        message: "✅ HR Login successful!",
        redirect: "/hr/dashboard",
        user: req.session.user
    });
}else {
                    res.status(401).json({ success: false, message: "❌ Invalid password!" });
                }
            } else {
                res.status(401).json({ success: false, message: "❌ Invalid email!" });
            }
        } catch (err) {
            console.error("❌ HR Login Error:", err);
            return res.status(500).json({ success: false, message: "⚠️ Error logging in!" });
        }
    }
});

// ➤ Save Candidate Profile
app.post("/candidate/profile", upload.single("aadharPdf"), async (req, res) => {
  const { c_mail, full_name, phone_no, linkedin_url } = req.body;
  const aadharPdfPath = req.file ? req.file.path : null;

  // Step 1: Validate all required fields
  if (!c_mail || !full_name || !phone_no || !linkedin_url || !aadharPdfPath) {
    return res.status(400).json({
      success: false,
      message: "⚠️ All profile fields are required!",
    });
  }

  try {
    // Step 2: Ensure candidate exists
    const candidateResult = await query("SELECT * FROM candid WHERE c_mail = ?", [c_mail]);
    if (candidateResult.length === 0) {
      return res.status(404).json({
        success: false,
        message: "❌ Candidate not found!",
      });
    }

    // Step 3: Insert or update profile
    const queryStr = `
      INSERT INTO candidate_profile (c_mail, full_name, phone_no, linkedin_url, aadhar_path)
      VALUES (?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        full_name = VALUES(full_name),
        phone_no = VALUES(phone_no),
        linkedin_url = VALUES(linkedin_url),
        aadhar_path = VALUES(aadhar_path)
    `;

    await query(queryStr, [
      c_mail,
      full_name,
      phone_no,
      linkedin_url,
      aadharPdfPath,
    ]);

    res.json({ success: true, message: "✅ Profile saved successfully!" });
  } catch (err) {
    console.error("❌ Candidate Profile Save Error:", err);
    return res.status(500).json({
      success: false,
      message: "⚠️ Error saving profile!",
    });
  }
});

// ➤ Save Resume Section
app.post("/candidate/resume", async (req, res) => {
  const { education, skills, experience } = req.body;
  const c_mail = req.session.user ? req.session.user.email : null;

  if (!c_mail) {
    return res.status(401).json({ success: false, message: "Login required!" });
  }

  // Debug log
  console.log("Resume Save Attempt:", { c_mail, education, experience, skills });

  const sql = `
    INSERT INTO candidate_resume (c_mail, education, experience, skills)
    VALUES (?, ?, ?, ?)
    ON DUPLICATE KEY UPDATE
      education = VALUES(education),
      experience = VALUES(experience),
      skills = VALUES(skills)
  `;

  try {
    await query(sql, [c_mail, education, experience, skills]);
    res.json({ success: true, message: "✅ Resume saved!" });
  } catch (err) {
    console.error("❌ Resume Save Error:", err);
    res.status(500).json({ success: false, message: "Error saving resume!" });
  }
});

//Download Resume
app.get("/candidate/download-resume", async (req, res) => {
  if (!req.session.user || !req.session.user.email) {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }

  const email = req.session.user.email;
  const formattedEmail = email.replace("@", "_at_");

  const pythonScriptPath = path.join(__dirname, "main.py");
  const outputPdfPath = path.join(__dirname, "output", `resume_${formattedEmail}.pdf`);

  exec(`python3 ${pythonScriptPath} --email="${email}"`, (error, stdout, stderr) => {
    if (error) {
      console.error("❌ PDF generation error:", stderr);
      return res.status(500).json({ success: false, message: "Failed to generate resume PDF" });
    }

    fs.readFile(outputPdfPath, (err, fileData) => {
      if (err) {
        console.error("❌ Error reading PDF:", err);
        return res.status(500).json({ success: false, message: "Resume PDF not found" });
      }

      res.setHeader("Content-Type", "application/pdf");
      res.setHeader("Content-Disposition", "attachment; filename=resume.pdf");
      res.send(fileData);
    });
  });
});


// ➤ Logout Route
app.post("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ success: false, message: "Error logging out!" });
    }
    res.json({ success: true, message: "Logged out successfully!", redirectTo: "/login/candidate" });
  });
});
// ➤ Add Job (HR)
app.post("/hr/add-job", async (req, res) => {
  const { title, location, description } = req.body;
  const hrId = req.session.user?.id;

  if (!hrId) {
    return res.status(401).json({ success: false, message: "Unauthorized" });
  }

  try {
    await query(
      `INSERT INTO job_description 
      (job_title, location, salary_range, skills_required, experience_required, HR_ID, is_active) 
      VALUES (?, ?, ?, ?, ?, ?, 1)`,
      [title, location, "Not specified", description, "Not specified", hrId]
    );

    res.json({ success: true });
  } catch (err) {
    console.error("Add Job Error:", err);
    res.status(500).json({ success: false });
  }
});


// ➤ Get Jobs (ONLY that HR)
app.get("/hr/jobs", async (req, res) => {
  const hrId = req.session.user?.id;

  if (!hrId) {
    return res.status(401).json([]);
  }

  try {
    const jobs = await query(
      `SELECT j.*, c.Company_Name 
       FROM job_description j
       JOIN company c ON j.HR_ID = c.HR_ID
       WHERE j.HR_ID = ? AND j.is_active = 1`,
      [hrId]
    );

    res.json(jobs);
  } catch (err) {
    console.error("Fetch Jobs Error:", err);
    res.status(500).json([]);
  }
});


// ➤ Delete Job
app.delete("/hr/delete-job/:id", async (req, res) => {
  const jobId = req.params.id;
  const hrId = req.session.user?.id;

  if (!hrId) {
    return res.status(401).json({ success: false });
  }

  try {
    await query(
      "DELETE FROM job_description WHERE job_id = ? AND HR_ID = ?",
      [jobId, hrId]
    );

    res.json({ success: true });
  } catch (err) {
    console.error("Delete Job Error:", err);
    res.status(500).json({ success: false });
  }
});

// ➤ Get ALL jobs for candidate
app.get("/jobs", async (req, res) => {
  try {
    const jobs = await query(`
      SELECT j.*, c.Company_Name 
      FROM job_description j
      JOIN company c ON j.HR_ID = c.HR_ID
      WHERE j.is_active = 1
    `);

    res.json(jobs);
  } catch (err) {
    console.error(err);
    res.status(500).json([]);
  }
});
// ➤ Apply Job
app.post("/apply-job", async (req, res) => {
  const { job_id } = req.body;
  const user = req.session.user;

  if (!user || !user.email) {
    return res.status(401).json({ success: false });
  }

  const c_mail = user.email;

  try {
    // 1️⃣ Get candidate resume
    const candidate = await query(
      "SELECT skills, experience FROM candidate_resume WHERE c_mail = ?",
      [c_mail]
    );

    if (candidate.length === 0) {
      return res.json({ success: false, message: "Resume not found" });
    }

    const userSkills = candidate[0].skills.toLowerCase();
    const userExp = candidate[0].experience.toLowerCase();

    // 2️⃣ Get job details
    const job = await query(
      "SELECT skills_required, experience_required, HR_ID FROM job_description WHERE job_id = ?",
      [job_id]
    );

    const jobSkills = job[0].skills_required.toLowerCase();
    const jobExp = job[0].experience_required.toLowerCase();
    const hrId = job[0].HR_ID;

    // 3️⃣ Matching logic
    let score = 0;

    // Skill matching
    const skillWords = jobSkills.split(",");
    skillWords.forEach(skill => {
      if (userSkills.includes(skill.trim())) {
        score += 2;
      }
    });

    // Experience matching (basic)
    if (userExp.includes(jobExp)) {
      score += 3;
    }

    // 4️⃣ Decide status
    let status = "Applied";

    if (score >= 5) {
      status = "Shortlisted";
    } else if (score <= 2) {
      status = "Rejected";
    }

    // 5️⃣ Save to DB
    await query(
      `INSERT INTO applications (job_id, c_mail, HR_ID, status)
       VALUES (?, ?, ?, ?)`,
      [job_id, c_mail, hrId, status]
    );

    res.json({ success: true, status });

  } catch (err) {
    console.error("Apply Job Error:", err);
    res.status(500).json({ success: false });
  }
});
//applicants
app.get("/hr/applicants", async (req, res) => {
  const hrId = req.session.user?.id;

  if (!hrId) {
    return res.status(401).json([]);
  }

  try {
    const data = await query(`
      SELECT a.*, j.job_title, r.skills, r.experience
      FROM applications a
      JOIN job_description j ON a.job_id = j.job_id
      JOIN candidate_resume r ON a.c_mail = r.c_mail
      WHERE a.HR_ID = ?
    `, [hrId]);

    res.json(data); // ✅ direct DB data
  } catch (err) {
    console.error(err);
    res.status(500).json([]);
  }
});
// Start Server
const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 Backend running on http://localhost:${PORT}`));