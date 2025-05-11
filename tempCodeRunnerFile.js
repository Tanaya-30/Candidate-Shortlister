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

const app = express();

// Middleware
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Session configuration
app.use(
  session({
    secret: "b2c839c2f7aeb09d1b86cf5d6f3e8b9a6b2d8e14adcf6e86b2b87be7fece63cd",
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false }, // Set `secure: true` when using HTTPS
  })
);

// Create uploads directory if it doesn't exist
if (!fs.existsSync("uploads")) {
  fs.mkdirSync("uploads");
}

// MySQL connection pool
const db = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "Tanaya", // Replace with your actual MySQL password
  database: "resume",
});

// Promisify db query for async/await
const query = util.promisify(db.query).bind(db);

// Encrypt password (using bcrypt)
async function encryptPassword(password) {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
}

// Strong password validation
function isValidPassword(password) {
  const regex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;
  return regex.test(password);
}

// Set up multer for file upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname));
  },
});

const upload = multer({
  storage,
  fileFilter: (req, file, cb) => {
    if (path.extname(file.originalname) !== ".pdf") {
      return cb(new Error("⚠️ Only PDF files are allowed!"));
    }
    cb(null, true);
  },
});

// Candidate Sign Up and Login
app.post("/candidate/submit", async (req, res) => {
  const { c_name, c_mail, c_pass } = req.body;

  if (!c_mail || !c_pass) {
    return res.status(400).json({ success: false, message: "⚠️ Email and password are required!" });
  }

  // Password validation
  if (!isValidPassword(c_pass)) {
    return res.status(400).json({
      success: false,
      message: "⚠️ Password must be at least 8 characters, include a number and a special character!",
    });
  }

  const encryptedPass = await encryptPassword(c_pass);

  if (c_name) {
    // Candidate Sign Up
    try {
      const result = await query("INSERT INTO candid (c_mail, c_name, c_pass) VALUES (?, ?, ?)", [
        c_mail,
        c_name,
        encryptedPass,
      ]);
      res.json({ success: true, message: "✅ Candidate account created successfully!" });
    } catch (err) {
      console.error("❌ Candidate Signup Error:", err);
      return res.status(400).json({ success: false, message: "⚠️ Email already exists!" });
    }
  } else {
    // Candidate Login
    try {
      const result = await query("SELECT * FROM candid WHERE c_mail = ?", [c_mail]);
      if (result.length > 0) {
        const match = await bcrypt.compare(c_pass, result[0].c_pass);
        if (match) {
          // Store user info in session
          req.session.user = {
            id: result[0].id,
            email: result[0].c_mail,
            name: result[0].c_name,
            type: "candidate",
          };
          res.json({
            success: true,
            message: "✅ Login successful!",
            redirect: "/candidate/dashboard",
            user: req.session.user,
          });
        } else {
          res.status(401).json({ success: false, message: "❌ Invalid password!" });
        }
      } else {
        res.status(401).json({ success: false, message: "❌ Invalid email!" });
      }
    } catch (err) {
      console.error("❌ Candidate Login Error:", err);
      return res.status(500).json({ success: false, message: "⚠️ Error logging in!" });
    }
  }
});

// Candidate Profile Endpoint with file upload
app.post("/candidate/profile", upload.single("aadharPdf"), async (req, res) => {
  const { c_mail, full_name, phone_no, linkedin_url } = req.body;
  const aadharPdfPath = req.file ? req.file.path : null;

  // Check for missing fields
  if (!c_mail || !full_name || !phone_no || !linkedin_url || !aadharPdfPath) {
    return res.status(400).json({ success: false, message: "⚠️ All profile fields are required!" });
  }

  try {
    // Check if the candidate already exists in the database
    const candidateResult = await query("SELECT * FROM candid WHERE c_mail = ?", [c_mail]);
    if (candidateResult.length === 0) {
      return res.status(404).json({ success: false, message: "❌ Candidate not found!" });
    }

    // Insert or update the candidate profile in the database
    const queryStr = `
      INSERT INTO candidate_profile (c_mail, full_name, phone_no, linkedin_url, aadhar_path)
      VALUES (?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE 
        full_name = ?, phone_no = ?, linkedin_url = ?, aadhar_path = ?
    `;

    await query(queryStr, [
      c_mail,
      full_name,
      phone_no,
      linkedin_url,
      aadharPdfPath,
      full_name,
      phone_no,
      linkedin_url,
      aadharPdfPath,
    ]);

    res.json({ success: true, message: "✅ Profile saved successfully!" });
  } catch (err) {
    console.error("❌ Candidate Profile Error:", err);
    return res.status(500).json({ success: false, message: "⚠️ Error saving profile!" });
  }
});

// Candidate Resume Endpoint
// Backend Route to handle resume saving
app.post("/candidate/resume", async (req, res) => {
  const { education, skills, experience } = req.body;

  // Ensure the user is logged in
  const c_mail = req.session.user ? req.session.user.email : null;
  if (!c_mail) {
    return res.status(401).json({ success: false, message: "You must be logged in to save your resume!" });
  }

  // Insert or update resume data
  const queryStr = `
    INSERT INTO candidate_resume (c_mail, education, experience, skills)
    VALUES (?, ?, ?, ?)
    ON DUPLICATE KEY UPDATE
      education = VALUES(education),
      experience = VALUES(experience),
      skills = VALUES(skills)
  `;

  try {
    await query(queryStr, [c_mail, education, experience, skills]);
    res.json({ success: true, message: "Resume saved successfully!" });
  } catch (err) {
    console.error("Error saving resume:", err);
    res.status(500).json({ success: false, message: "Error saving resume!" });
  }
});



// Logout Route
// Logout Route with redirection to login page
app.post("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ success: false, message: "⚠️ Error logging out!" });
    }
    // Redirect to login page after successful logout
    res.json({ success: true, message: "✅ Logout successful!", redirectTo: "/login/candidate" });
  });
});


const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 Backend running on http://localhost:${PORT}`));
