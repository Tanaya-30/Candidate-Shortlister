
// const express = require("express");
// const mysql = require("mysql2");
// const bodyParser = require("body-parser");
// const bcrypt = require("bcryptjs");
// const cors = require("cors");
// const multer = require("multer");
// const path = require("path");
// const fs = require("fs");
// const util = require("util");

// const app = express();
// //app.use('/uploads', express.static(path.join(__dirname, 'uploads')));
// // Middleware
// app.use(cors());
// app.use(bodyParser.urlencoded({ extended: true }));
// app.use(express.json());
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// // Create uploads directory if it doesn't exist
// if (!fs.existsSync("uploads")) {
//     fs.mkdirSync("uploads");
// }

// // MySQL connection
// const db = mysql.createPool({
//     host: "localhost",
//     user: "root",
//     password: "Tanaya", // Replace with your actual MySQL password
//     database: "resume"
// });

// // Promisify db query for async/await
// const query = util.promisify(db.query).bind(db);

// // Encrypt password (using bcrypt)
// async function encryptPassword(password) {
//     const salt = await bcrypt.genSalt(10);
//     const hashedPassword = await bcrypt.hash(password, salt);
//     return hashedPassword;
// }

// // Set up multer for file upload
// const storage = multer.diskStorage({
//     destination: function (req, file, cb) {
//         cb(null, "uploads/");
//     },
//     filename: function (req, file, cb) {
//         const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1E9);
//         cb(null, file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname));
//     }
// });

// const upload = multer({ storage: storage });

// // Candidate Sign Up and Login
// app.post("/candidate/submit", async (req, res) => {
//     const { c_name, c_mail, c_pass } = req.body;

//     if (!c_mail || !c_pass) {
//         return res.status(400).json({ success: false, message: "⚠️ Email and password are required!" });
//     }

//     const encryptedPass = await encryptPassword(c_pass);

//     if (c_name) {
//         // Candidate Sign Up
//         try {
//             const result = await query("INSERT INTO candid (c_mail, c_name, c_pass) VALUES (?, ?, ?)", [c_mail, c_name, encryptedPass]);
//             res.json({ success: true, message: "✅ Candidate account created successfully!" });
//         } catch (err) {
//             console.error("❌ Candidate Signup Error:", err);
//             return res.status(400).json({ success: false, message: "⚠️ Email already exists!" });
//         }
//     } else {
//         // Candidate Login
//         try {
//             const result = await query("SELECT * FROM candid WHERE c_mail = ?", [c_mail]);
//             if (result.length > 0) {
//                 const match = await bcrypt.compare(c_pass, result[0].c_pass);
//                 if (match) {
//                     res.json({
//                         success: true,
//                         message: "✅ Login successful!",
//                         redirect: "/candidate/dashboard",
//                         user: {
//                             id: result[0].id,
//                             email: result[0].c_mail,
//                             name: result[0].c_name,
//                             type: "candidate"
//                         }
//                     });
//                 } else {
//                     res.status(401).json({ success: false, message: "❌ Invalid password!" });
//                 }
//             } else {
//                 res.status(401).json({ success: false, message: "❌ Invalid email!" });
//             }
//         } catch (err) {
//             console.error("❌ Candidate Login Error:", err);
//             return res.status(500).json({ success: false, message: "⚠️ Error logging in!" });
//         }
//     }
// });

// // Candidate Profile Endpoint with file upload
// // Candidate Profile Endpoint with file upload
// app.post("/candidate/profile", upload.single("aadharPdf"), async (req, res) => {
//     const { c_mail, full_name, phone_no, linkedin_url } = req.body;
//     const aadharPdfPath = req.file ? req.file.path : null;

//     // Check for missing fields
//     if (!c_mail || !full_name || !phone_no || !linkedin_url || !aadharPdfPath) {
//         return res.status(400).json({ success: false, message: "⚠️ All profile fields are required!" });
//     }

//     try {
//         // Check if the candidate already exists in the database
//         const candidateResult = await query("SELECT * FROM candid WHERE c_mail = ?", [c_mail]);
//         if (candidateResult.length === 0) {
//             return res.status(404).json({ success: false, message: "❌ Candidate not found!" });
//         }

//         // Insert or update the candidate profile in the database
//         const queryStr = `
//             INSERT INTO candidate_profile (c_mail, full_name, phone_no, linkedin_url, aadhar_path)
//             VALUES (?, ?, ?, ?, ?)
//             ON DUPLICATE KEY UPDATE 
//                 full_name = ?, phone_no = ?, linkedin_url = ?, aadhar_path = ?
//         `;

//         await query(queryStr, [c_mail, full_name, phone_no, linkedin_url, aadharPdfPath, full_name, phone_no, linkedin_url, aadharPdfPath]);

//         res.json({ success: true, message: "✅ Profile saved successfully!" });
//     } catch (err) {
//         console.error("❌ Candidate Profile Error:", err);
//         return res.status(500).json({ success: false, message: "⚠️ Error saving profile!" });
//     }
// });


// // Candidate Resume Endpoint
// app.post("/candidate/resume", async (req, res) => {
//     const { cid, c_mail, education, experience, skills } = req.body;

//     if (!cid || !c_mail || !education || !experience || !skills) {
//         return res.status(400).json({ success: false, message: "⚠️ All resume fields are required!" });
//     }

//     const queryStr = `
//         INSERT INTO candidate_resume (cid, c_mail, education, experience, skills)
//         VALUES (?, ?, ?, ?, ?)
//         ON DUPLICATE KEY UPDATE
//             education = VALUES(education),
//             experience = VALUES(experience),
//             skills = VALUES(skills)
//     `;
//     try {
//         await query(queryStr, [cid, c_mail, education, experience, skills]);
//         res.json({ success: true, message: "✅ Resume saved successfully!" });
//     } catch (err) {
//         console.error("❌ Resume Save Error:", err);
//         return res.status(500).json({ success: false, message: "⚠️ Error saving resume!" });
//     }
// });

// // HR Sign Up and Login
// app.post("/hr/submit", async (req, res) => {
//     const { hr_name, hr_mail, hr_pass, company_name } = req.body;

//     if (!hr_mail || !hr_pass) {
//         return res.status(400).json({ success: false, message: "⚠️ Email and password are required!" });
//     }

//     const encryptedPass = await encryptPassword(hr_pass);

//     if (hr_name && company_name) {
//         // HR Sign Up
//         try {
//             await query("INSERT INTO company (Name, Email, Password_, Company_Name) VALUES (?, ?, ?, ?)", [hr_name, hr_mail, encryptedPass, company_name]);
//             res.json({ success: true, message: "✅ HR account created successfully!" });
//         } catch (err) {
//             console.error("❌ HR Signup Error:", err);
//             return res.status(400).json({ success: false, message: "⚠️ Email already exists!" });
//         }
//     } else {
//         // HR Login
//         try {
//             const result = await query("SELECT * FROM company WHERE Email = ?", [hr_mail]);
//             if (result.length > 0) {
//                 const match = await bcrypt.compare(hr_pass, result[0].Password_);
//                 if (match) {
//                     res.json({
//                         success: true,
//                         message: "✅ HR Login successful!",
//                         redirect: "/hr/dashboard",
//                         user: {
//                             id: result[0].HR_ID,
//                             email: result[0].Email,
//                             name: result[0].Name,
//                             company: result[0].Company_Name,
//                             type: "hr"
//                         }
//                     });
//                 } else {
//                     res.status(401).json({ success: false, message: "❌ Invalid password!" });
//                 }
//             } else {
//                 res.status(401).json({ success: false, message: "❌ Invalid email!" });
//             }
//         } catch (err) {
//             console.error("❌ HR Login Error:", err);
//             return res.status(500).json({ success: false, message: "⚠️ Error logging in!" });
//         }
//     }
// });

// const PORT = 3000;
// app.listen(PORT, () => console.log(`🚀 Backend running on http://localhost:${PORT}`));


// working neeche wala
// const express = require("express");
// const mysql = require("mysql2");
// const bodyParser = require("body-parser");
// const bcrypt = require("bcryptjs");
// const cors = require("cors");
// const multer = require("multer");
// const path = require("path");
// const fs = require("fs");
// const util = require("util");
// const session = require("express-session");

// const app = express();

// // Middleware
// app.use(bodyParser.urlencoded({ extended: true }));
// app.use(express.json());
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));
// app.use(
//   cors({
//     origin: "http://localhost:3001", // Frontend port
//     credentials: true,
//   })
// );
// app.use(express.json());
// // Session Configuration
// app.use(
//   session({
//     secret: "b2c839c2f7aeb09d1b86cf5d6f3e8b9a6b2d8e14adcf6e86b2b87be7fece63cd",
//     resave: false,
//     saveUninitialized: false,
//     cookie: { secure: false }, // Change to true with HTTPS
//   })
// );

// // Create uploads directory if not exists
// if (!fs.existsSync("uploads")) {
//   fs.mkdirSync("uploads");
// }

// // MySQL connection pool
// const db = mysql.createPool({
//   host: "localhost",
//   user: "root",
//   password: "Tanaya", // Change as needed
//   database: "resume",
// });

// // Promisify query
// const query = util.promisify(db.query).bind(db);

// // Password utilities
// async function encryptPassword(password) {
//   const salt = await bcrypt.genSalt(10);
//   return await bcrypt.hash(password, salt);
// }

// function isValidPassword(password) {
//   const regex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;
//   return regex.test(password);
// }

// // Multer storage setup
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "uploads/");
//   },
//   filename: (req, file, cb) => {
//     const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
//     cb(null, file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname));
//   },
// });
// const upload = multer({
//   storage,
//   fileFilter: (req, file, cb) => {
//     if (path.extname(file.originalname) !== ".pdf") {
//       return cb(new Error("Only PDF files are allowed!"));
//     }
//     cb(null, true);
//   },
// });

// // ➤ Candidate Signup/Login
// app.post("/candidate/submit", async (req, res) => {
//   const { c_name, c_mail, c_pass } = req.body;

//   if (!c_mail || !c_pass) {
//     return res.status(400).json({ success: false, message: "Email and password are required!" });
//   }

//   if (!isValidPassword(c_pass)) {
//     return res.status(400).json({
//       success: false,
//       message: "Password must be at least 8 characters with a number and special character.",
//     });
//   }

//   const encryptedPass = await encryptPassword(c_pass);

//   if (c_name) {
//     try {
//       await query("INSERT INTO candid (c_mail, c_name, c_pass) VALUES (?, ?, ?)", [
//         c_mail,
//         c_name,
//         encryptedPass,
//       ]);
//       res.json({ success: true, message: "Candidate account created!" });
//     } catch (err) {
//       console.error("Signup Error:", err);
//       return res.status(400).json({ success: false, message: "Email already exists!" });
//     }
//   } else {
//     try {
//       const result = await query("SELECT * FROM candid WHERE c_mail = ?", [c_mail]);
//       if (result.length > 0) {
//         const match = await bcrypt.compare(c_pass, result[0].c_pass);
//         if (match) {
//           req.session.user = {
//             id: result[0].id,
//             email: result[0].c_mail,
//             name: result[0].c_name,
//             type: "candidate",
//           };
//           res.json({
//             success: true,
//             message: "Login successful!",
//             user: req.session.user,
//             redirect: "/candidate/dashboard",
//           });
//         } else {
//           res.status(401).json({ success: false, message: "Invalid password!" });
//         }
//       } else {
//         res.status(401).json({ success: false, message: "Invalid email!" });
//       }
//     } catch (err) {
//       console.error("Login Error:", err);
//       return res.status(500).json({ success: false, message: "Error logging in!" });
//     }
//   }
// });

// // ➤ Save Candidate Profile
// app.post("/candidate/profile", upload.single("aadharPdf"), async (req, res) => {
//   const { c_mail, full_name, phone_no, linkedin_url } = req.body;
//   const aadharPdfPath = req.file ? req.file.path : null;

//   // Step 1: Validate all required fields
//   if (!c_mail || !full_name || !phone_no || !linkedin_url || !aadharPdfPath) {
//     return res.status(400).json({
//       success: false,
//       message: "⚠️ All profile fields are required!",
//     });
//   }

//   try {
//     // Step 2: Ensure candidate exists
//     const candidateResult = await query("SELECT * FROM candid WHERE c_mail = ?", [c_mail]);
//     if (candidateResult.length === 0) {
//       return res.status(404).json({
//         success: false,
//         message: "❌ Candidate not found!",
//       });
//     }

//     // Step 3: Insert or update profile
//     const queryStr = `
//       INSERT INTO candidate_profile (c_mail, full_name, phone_no, linkedin_url, aadhar_path)
//       VALUES (?, ?, ?, ?, ?)
//       ON DUPLICATE KEY UPDATE
//         full_name = VALUES(full_name),
//         phone_no = VALUES(phone_no),
//         linkedin_url = VALUES(linkedin_url),
//         aadhar_path = VALUES(aadhar_path)
//     `;

//     await query(queryStr, [
//       c_mail,
//       full_name,
//       phone_no,
//       linkedin_url,
//       aadharPdfPath,
//     ]);

//     res.json({ success: true, message: "✅ Profile saved successfully!" });
//   } catch (err) {
//     console.error("❌ Candidate Profile Save Error:", err);
//     return res.status(500).json({
//       success: false,
//       message: "⚠️ Error saving profile!",
//     });
//   }
// });
// // ➤ Save Resume Section
// app.post("/candidate/resume", async (req, res) => {
//   const { education, skills, experience } = req.body;
//   const c_mail = req.session.user ? req.session.user.email : null;

//   if (!c_mail) {
//     return res.status(401).json({ success: false, message: "Login required!" });
//   }

//   // Debug log
//   console.log("Resume Save Attempt:", { c_mail, education, experience, skills });

//   const sql = `
//     INSERT INTO candidate_resume (c_mail, education, experience, skills)
//     VALUES (?, ?, ?, ?)
//     ON DUPLICATE KEY UPDATE
//       education = VALUES(education),
//       experience = VALUES(experience),
//       skills = VALUES(skills)
//   `;

//   try {
//     await query(sql, [c_mail, education, experience, skills]);
//     res.json({ success: true, message: "✅ Resume saved!" });
//   } catch (err) {
//     console.error("❌ Resume Save Error:", err);
//     res.status(500).json({ success: false, message: "Error saving resume!" });
//   }
// });


// // ➤ Logout Route
// app.post("/logout", (req, res) => {
//   req.session.destroy((err) => {
//     if (err) {
//       return res.status(500).json({ success: false, message: "Error logging out!" });
//     }
//     res.json({ success: true, message: "Logged out successfully!", redirectTo: "/login/candidate" });
//   });
// });

// // Start Server
// const PORT = 3000;
// app.listen(PORT, () => console.log(`🚀 Backend running on http://localhost:${PORT}`));

//my try
// const express = require("express");
// const mysql = require("mysql2");
// const bodyParser = require("body-parser");
// const bcrypt = require("bcryptjs");
// const cors = require("cors");
// const multer = require("multer");
// const path = require("path");
// const fs = require("fs");
// const util = require("util");
// const session = require("express-session");

// const app = express();

// // Middleware
// app.use(bodyParser.urlencoded({ extended: true }));
// app.use(express.json());
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));
// app.use(
//   cors({
//     origin: "http://localhost:3001", // Frontend port
//     credentials: true,
//   })
// );
// app.use(express.json());
// // Session Configuration
// app.use(
//   session({
//     secret: "b2c839c2f7aeb09d1b86cf5d6f3e8b9a6b2d8e14adcf6e86b2b87be7fece63cd",
//     resave: false,
//     saveUninitialized: true,
//     cookie: { secure: false }, // Change to true with HTTPS
//   })
// );

// // Create uploads directory if not exists
// if (!fs.existsSync("uploads")) {
//   fs.mkdirSync("uploads");
// }

// // MySQL connection pool
// const db = mysql.createPool({
//   host: "localhost",
//   user: "root",
//   password: "Tanaya", // Change as needed
//   database: "resume",
// });

// // Promisify query
// const query = util.promisify(db.query).bind(db);



// // Password utilities
// async function encryptPassword(password) {
//   const salt = await bcrypt.genSalt(10);
//   return await bcrypt.hash(password, salt);
// }

// function isValidPassword(password) {
//   const regex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;
//   return regex.test(password);
// }

// // Multer storage setup
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "uploads/");
//   },
//   filename: (req, file, cb) => {
//     const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
//     cb(null, file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname));
//   },
// });
// const upload = multer({
//   storage,
//   fileFilter: (req, file, cb) => {
//     if (path.extname(file.originalname) !== ".pdf") {
//       return cb(new Error("Only PDF files are allowed!"));
//     }
//     cb(null, true);
//   },
// });

// //session
// app.get("/session", (req, res) => {
//   if (req.session && req.session.user) {
//     res.json({ loggedIn: true, user: req.session.user });
//   } else {
//     res.status(401).json({ loggedIn: false, message: "Not logged in" });
//   }
// });

// // ➤ Candidate Signup/Login
// app.post("/candidate/submit", async (req, res) => {
//   const { c_name, c_mail, c_pass } = req.body;

//   if (!c_mail || !c_pass) {
//     return res.status(400).json({ success: false, message: "Email and password are required!" });
//   }

//   if (!isValidPassword(c_pass)) {
//     return res.status(400).json({
//       success: false,
//       message: "Password must be at least 8 characters with a number and special character.",
//     });
//   }

//   const encryptedPass = await encryptPassword(c_pass);

//   if (c_name) {
//     try {
//       await query("INSERT INTO candid (c_mail, c_name, c_pass) VALUES (?, ?, ?)", [
//         c_mail,
//         c_name,
//         encryptedPass,
//       ]);
//       res.json({ success: true, message: "Candidate account created!" });
//     } catch (err) {
//       console.error("Signup Error:", err);
//       return res.status(400).json({ success: false, message: "Email already exists!" });
//     }
//   } else {
//     try {
//       const result = await query("SELECT * FROM candid WHERE c_mail = ?", [c_mail]);
//       if (result.length > 0) {
//         const match = await bcrypt.compare(c_pass, result[0].c_pass);
//         if (match) {
//        req.session.user = {
//       email: result[0].c_mail,
//     };
//           res.json({
//             success: true,
//             message: "Login successful!",
//             user: req.session.user,
//             redirect: "/candidate/dashboard",
//           });
//         } else {
//           res.status(401).json({ success: false, message: "Invalid password!" });
//         }
//       } else {
//         res.status(401).json({ success: false, message: "Invalid email!" });
//       }
//     } catch (err) {
//       console.error("Login Error:", err);
//       return res.status(500).json({ success: false, message: "Error logging in!" });
//     }
//   }
// });

// // ➤ Save Candidate Profile
// app.post("/candidate/profile", upload.single("aadharPdf"), async (req, res) => {
//   const { c_mail, full_name, phone_no, linkedin_url } = req.body;
//   const aadharPdfPath = req.file ? req.file.path : null;

//   // Step 1: Validate all required fields
//   if (!c_mail || !full_name || !phone_no || !linkedin_url || !aadharPdfPath) {
//     return res.status(400).json({
//       success: false,
//       message: "⚠️ All profile fields are required!",
//     });
//   }

//   try {
//     // Step 2: Ensure candidate exists
//     const candidateResult = await query("SELECT * FROM candid WHERE c_mail = ?", [c_mail]);
//     if (candidateResult.length === 0) {
//       return res.status(404).json({
//         success: false,
//         message: "❌ Candidate not found!",
//       });
//     }

//     // Step 3: Insert or update profile
//     const queryStr = `
//       INSERT INTO candidate_profile (c_mail, full_name, phone_no, linkedin_url, aadhar_path)
//       VALUES (?, ?, ?, ?, ?)
//       ON DUPLICATE KEY UPDATE
//         full_name = VALUES(full_name),
//         phone_no = VALUES(phone_no),
//         linkedin_url = VALUES(linkedin_url),
//         aadhar_path = VALUES(aadhar_path)
//     `;

//     await query(queryStr, [
//       c_mail,
//       full_name,
//       phone_no,
//       linkedin_url,
//       aadharPdfPath,
//     ]);

//     res.json({ success: true, message: "✅ Profile saved successfully!" });
//   } catch (err) {
//     console.error("❌ Candidate Profile Save Error:", err);
//     return res.status(500).json({
//       success: false,
//       message: "⚠️ Error saving profile!",
//     });
//   }
// });
// // ➤ Save Resume Section
// app.post("/candidate/resume", async (req, res) => {
//   const { education, skills, experience } = req.body;
//   const c_mail = req.session.user ? req.session.user.email : null;

//   if (!c_mail) {
//     return res.status(401).json({ success: false, message: "Login required!" });
//   }

//   // Debug log
//   console.log("Resume Save Attempt:", { c_mail, education, experience, skills });

//   const sql = `
//     INSERT INTO candidate_resume (c_mail, education, experience, skills)
//     VALUES (?, ?, ?, ?)
//     ON DUPLICATE KEY UPDATE
//       education = VALUES(education),
//       experience = VALUES(experience),
//       skills = VALUES(skills)
//   `;

//   try {
//     await query(sql, [c_mail, education, experience, skills]);
//     res.json({ success: true, message: "✅ Resume saved!" });
//   } catch (err) {
//     console.error("❌ Resume Save Error:", err);
//     res.status(500).json({ success: false, message: "Error saving resume!" });
//   }
// });


// // ➤ Logout Route
// app.post("/logout", (req, res) => {
//   req.session.destroy((err) => {
//     if (err) {
//       return res.status(500).json({ success: false, message: "Error logging out!" });
//     }
//     res.json({ success: true, message: "Logged out successfully!", redirectTo: "/login/candidate" });
//   });
// });

// // Start Server
// const PORT = 3000;
// app.listen(PORT, () => console.log(`🚀 Backend running on http://localhost:${PORT}`));




// dailog
// const express = require("express");
// const mysql = require("mysql2");
// const bodyParser = require("body-parser");
// const bcrypt = require("bcryptjs");
// const cors = require("cors");
// const multer = require("multer");
// const path = require("path");
// const fs = require("fs");
// const util = require("util");
// const session = require("express-session");

// const app = express();

// // Middleware
// app.use(bodyParser.urlencoded({ extended: true }));
// app.use(express.json());
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// app.use(
//   cors({
//     origin: "http://localhost:3001",
//     credentials: true,
//   })
// );

// // Session Configuration
// app.use(
//   session({
//     secret: "b2c839c2f7aeb09d1b86cf5d6f3e8b9a6b2d8e14adcf6e86b2b87be7fece63cd",
//     resave: false,
//     saveUninitialized: true,
//     cookie: { secure: false, httpOnly: true, sameSite: 'Lax' }, // For HTTP only. Set to true if using HTTPS
//   })
// );

// // Create uploads folder if not present
// if (!fs.existsSync("uploads")) {
//   fs.mkdirSync("uploads");
// }

// // MySQL connection pool
// const db = mysql.createPool({
//   host: "localhost",
//   user: "root",
//   password: "Tanaya",
//   database: "resume",
// });

// const query = util.promisify(db.query).bind(db);

// // Password encryption
// async function encryptPassword(password) {
//   const salt = await bcrypt.genSalt(10);
//   return await bcrypt.hash(password, salt);
// }

// function isValidPassword(password) {
//   const regex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;
//   return regex.test(password);
// }

// // Multer storage config
// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, "uploads/");
//   },
//   filename: (req, file, cb) => {
//     const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
//     cb(null, file.fieldname + "-" + uniqueSuffix + path.extname(file.originalname));
//   },
// });
// const upload = multer({
//   storage,
//   fileFilter: (req, file, cb) => {
//     if (path.extname(file.originalname) !== ".pdf") {
//       return cb(new Error("Only PDF files are allowed!"));
//     }
//     cb(null, true);
//   },
// });

// // ➤ Candidate Login/Signup
// app.post("/candidate/submit", async (req, res) => {
//   const { c_name, c_mail, c_pass } = req.body;

//   if (!c_mail || !c_pass) {
//     return res.status(400).json({ success: false, message: "Email and password are required!" });
//   }

//   if (!isValidPassword(c_pass)) {
//     return res.status(400).json({
//       success: false,
//       message: "Password must be at least 8 characters with a number and special character.",
//     });
//   }

//   const encryptedPass = await encryptPassword(c_pass);

//   if (c_name) {
//     // Signup
//     try {
//       await query("INSERT INTO candid (c_mail, c_name, c_pass) VALUES (?, ?, ?)", [
//         c_mail,
//         c_name,
//         encryptedPass,
//       ]);
//       res.json({ success: true, message: "Candidate account created!" });
//     } catch (err) {
//       console.error("Signup Error:", err);
//       return res.status(400).json({ success: false, message: "Email already exists!" });
//     }
//   } else {
//     // Login
//     try {
//       const result = await query("SELECT * FROM candid WHERE c_mail = ?", [c_mail]);
//       if (result.length > 0) {
//         const match = await bcrypt.compare(c_pass, result[0].c_pass);
//         if (match) {
//           req.session.user = {
//             id: result[0].id,
//             email: result[0].c_mail,
//             name: result[0].c_name,
//             type: "candidate",
//           };
//           res.json({
//             success: true,
//             message: "Login successful!",
//             user: req.session.user,
//             redirect: "/candidate/dashboard",
//           });
//         } else {
//           res.status(401).json({ success: false, message: "Invalid password!" });
//         }
//       } else {
//         res.status(401).json({ success: false, message: "Invalid email!" });
//       }
//     } catch (err) {
//       console.error("Login Error:", err);
//       return res.status(500).json({ success: false, message: "Error logging in!" });
//     }
//   }
// });

// // ➤ Save Candidate Profile
// app.post("/candidate/profile", upload.single("aadharPdf"), async (req, res) => {
//   const { full_name, phone_no, linkedin_url } = req.body;
//   const c_mail = req.session.user ? req.session.user.email : null;
//   const aadharPdfPath = req.file ? req.file.path : null;

//   if (!c_mail || !full_name || !phone_no || !linkedin_url || !aadharPdfPath) {
//     return res.status(400).json({ success: false, message: "All fields required!" });
//   }

//   try {
//     const existing = await query("SELECT * FROM candid WHERE c_mail = ?", [c_mail]);
//     if (existing.length === 0) {
//       return res.status(404).json({ success: false, message: "Candidate not found!" });
//     }

//     const sql = `
//       INSERT INTO candidate_profile (c_mail, full_name, phone_no, linkedin_url, aadhar_path)
//       VALUES (?, ?, ?, ?, ?)
//       ON DUPLICATE KEY UPDATE 
//         full_name = ?, phone_no = ?, linkedin_url = ?, aadhar_path = ?
//     `;

//     await query(sql, [
//       c_mail,
//       full_name,
//       phone_no,
//       linkedin_url,
//       aadharPdfPath,
//       full_name,
//       phone_no,
//       linkedin_url,
//       aadharPdfPath,
//     ]);

//     res.json({ success: true, message: "Profile saved!" });
//   } catch (err) {
//     console.error("Profile Error:", err);
//     res.status(500).json({ success: false, message: "Error saving profile!" });
//   }
// });

// // ➤ Save Resume
// app.post("/candidate/resume", async (req, res) => {
//   const { education, skills, experience } = req.body;
//   const c_mail = req.session.user ? req.session.user.email : null;

//   if (!c_mail) {
//     return res.status(401).json({ success: false, message: "Login required!" });
//   }

//   const sql = `
//     INSERT INTO candidate_resume (c_mail, education, experience, skills)
//     VALUES (?, ?, ?, ?)
//     ON DUPLICATE KEY UPDATE
//       education = VALUES(education),
//       experience = VALUES(experience),
//       skills = VALUES(skills)
//   `;

//   try {
//     await query(sql, [c_mail, education, experience, skills]);
//     res.json({ success: true, message: "Resume saved!" });
//   } catch (err) {
//     console.error("Resume Error:", err);
//     res.status(500).json({ success: false, message: "Error saving resume!" });
//   }
// });

// // ➤ Session Check
// app.get("/session/check", (req, res) => {
//   if (req.session.user) {
//     res.json({ loggedIn: true, user: req.session.user });
//   } else {
//     res.json({ loggedIn: false });
//   }
// });

// // ➤ Logout
// app.post("/logout", (req, res) => {
//   req.session.destroy((err) => {
//     if (err) {
//       return res.status(500).json({ success: false, message: "Error logging out!" });
//     }
//     res.clearCookie('connect.sid'); 
//     res.json({ success: true, message: "Logged out successfully!", redirectTo: "/login/candidate" });
//   });
// });

// // Start Backend Server
// const PORT = 3000;
// app.listen(PORT, () => console.log(`🚀 Backend running on http://localhost:${PORT}`));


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
    cookie: { secure: false }, // Change to true with HTTPS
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


// ➤ Logout Route
app.post("/logout", (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ success: false, message: "Error logging out!" });
    }
    res.json({ success: true, message: "Logged out successfully!", redirectTo: "/login/candidate" });
  });
});

// Start Server
const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 Backend running on http://localhost:${PORT}`));