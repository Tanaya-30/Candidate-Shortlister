// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom"; // Use this to navigate to the dashboard
// import "./login.css";

// const Login = ({ setIsLoggedIn }) => {
//   const [isSignup, setIsSignup] = useState(false);
//   const [c_name, setName] = useState("");
//   const [c_mail, setEmail] = useState("");
//   const [c_pass, setPassword] = useState("");
//   const [message, setMessage] = useState("");
//   const navigate = useNavigate(); // Hook for navigation

//   useEffect(() => {
//     // Add 'login-page' class when login page is active
//     document.body.classList.add("login-page");

//     // Cleanup: Remove 'login-page' class on unmount or when navigating away
//     return () => {
//       document.body.classList.remove("login-page");
//     };
//   }, []);

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     const res = await fetch("http://localhost:3000/submit", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({
//         c_name: isSignup ? c_name : "",
//         c_mail,
//         c_pass,
//       }),
//     });

//     const data = await res.json();
//     setMessage(data.message);

//     if (data.success) {
//       setTimeout(() => {
//         if (isSignup) {
//           setIsSignup(false); // Switch to login view after signup
//         } else {
//           setIsLoggedIn(true); // Set login state
//           navigate("/dashboard"); // Redirect to the Dashboard page
//         }
//       }, 1500);
//     }
//   };

//   return (
//     <div className="login-page">
//       <div className="auth-container">
//         <div className="card">
//           <h2>{isSignup ? "Create Account" : "Login"}</h2>
//           {message && (
//             <p style={{ color: "lightgreen", marginBottom: "10px" }}>{message}</p>
//           )}

//           <form onSubmit={handleSubmit}>
//             {isSignup && (
//               <input
//                 type="text"
//                 placeholder="Name"
//                 value={c_name}
//                 onChange={(e) => setName(e.target.value)}
//                 required
//               />
//             )}
//             <input
//               type="email"
//               placeholder="Email"
//               value={c_mail}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//             />
//             <input
//               type="password"
//               placeholder="Password"
//               value={c_pass}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//             />
//             <button type="submit">{isSignup ? "Sign Up" : "Login"}</button>
//           </form>

//           <p style={{ marginTop: "15px" }}>
//             {isSignup ? "Already have an account?" : "Don't have an account?"}
//             <button
//               className="switch-button"
//               onClick={() => setIsSignup(!isSignup)}
//             >
//               {isSignup ? "Login" : "Sign Up"}
//             </button>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

//2nd 

// export default Login;



//neeche waala working
// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import "./login.css";

// const Login = ({ setIsLoggedIn, setUser }) => {
//   const [isSignup, setIsSignup] = useState(false);
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [message, setMessage] = useState("");
//   const navigate = useNavigate();

//   useEffect(() => {
//     document.body.classList.add("login-page");
//     return () => {
//       document.body.classList.remove("login-page");
//     };
//   }, []);

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await fetch("http://localhost:3000/candidate/submit", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           c_name: isSignup ? name : "",
//           c_mail: email,
//           c_pass: password,
//         }),
//       });

//       const data = await res.json();
//       setMessage(data.message);

//       if (data.success) {
//         setTimeout(() => {
//           if (isSignup) {
//             setIsSignup(false);
//           } else {
//             setIsLoggedIn(true);
//             setUser({ ...data.user, type: "candidate" });
//             navigate("/dashboard");
//           }
//         }, 1500);
//       }
//     } catch (error) {
//       console.error("Candidate login error:", error);
//       setMessage("⚠️ Connection error. Please try again.");
//     }
//   };

//   return (
//     <div className="login-page">
//       <div className="auth-container">
//         <div className="card">
//           <h2>{isSignup ? "Create Candidate Account" : "Candidate Login"}</h2>

//           {message && (
//             <p className={`message ${message.includes("✅") ? "success" : "error"}`}>
//               {message}
//             </p>
//           )}

//           <form onSubmit={handleSubmit}>
//             {isSignup && (
//               <input
//                 type="text"
//                 placeholder="Full Name"
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//                 required
//               />
//             )}
//             <input
//               type="email"
//               placeholder="Email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//             />
//             <input
//               type="password"
//               placeholder="Password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//             />
//             <button type="submit">{isSignup ? "Sign Up" : "Login"}</button>
//           </form>

//           <p className="switch-text">
//             {isSignup ? "Already have an account?" : "Don't have an account?"}
//             <button className="switch-button" onClick={() => setIsSignup(!isSignup)}>
//               {isSignup ? "Login" : "Sign Up"}
//             </button>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;



//mine try
// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import "./login.css";

// const Login = ({ setIsLoggedIn, setUser }) => {
//   const [isSignup, setIsSignup] = useState(false);
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [message, setMessage] = useState("");
//   const navigate = useNavigate();

//   useEffect(() => {
//     document.body.classList.add("login-page");
//     return () => {
//       document.body.classList.remove("login-page");
//     };
//   }, []);

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       const res = await fetch("http://localhost:3000/candidate/submit", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         credentials: "include",
//         body: JSON.stringify({
//           c_name: isSignup ? name : "",
//           c_mail: email,
//           c_pass: password,
//         }),
//       });

//       const data = await res.json();
//       setMessage(data.message);

//       if (data.success) {
//         setTimeout(() => {
//           if (isSignup) {
//             setIsSignup(false);
//           } else {
//             setIsLoggedIn(true);
//             setUser({ ...data.user, type: "candidate" });
//             navigate("/dashboard");
//           }
//         }, 1500);
//       }
//     } catch (error) {
//       console.error("Candidate login error:", error);
//       setMessage("⚠️ Connection error. Please try again.");
//     }
//   };

//   return (
//     <div className="login-page">
//       <div className="auth-container">
//         <div className="card">
//           <h2>{isSignup ? "Create Candidate Account" : "Candidate Login"}</h2>

//           {message && (
//             <p className={`message ${message.includes("✅") ? "success" : "error"}`}>
//               {message}
//             </p>
//           )}

//           <form onSubmit={handleSubmit}>
//             {isSignup && (
//               <input
//                 type="text"
//                 placeholder="Full Name"
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//                 required
//               />
//             )}
//             <input
//               type="email"
//               placeholder="Email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//             />
//             <input
//               type="password"
//               placeholder="Password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               required
//             />
//             <button type="submit">{isSignup ? "Sign Up" : "Login"}</button>
//           </form>

//           <p className="switch-text">
//             {isSignup ? "Already have an account?" : "Don't have an account?"}
//             <button className="switch-button" onClick={() => setIsSignup(!isSignup)}>
//               {isSignup ? "Login" : "Sign Up"}
//             </button>
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Login;
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";

const Login = ({ setIsLoggedIn, setUser }) => {
  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    document.body.classList.add("login-page");
    return () => {
      document.body.classList.remove("login-page");
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:3000/candidate/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          c_name: isSignup ? name : "",
          c_mail: email,
          c_pass: password,
        }),
      });

      const data = await res.json();
      setMessage(data.message);

      if (data.success) {
        setTimeout(() => {
          if (isSignup) {
            setIsSignup(false);
          } else {
            setIsLoggedIn(true);
            setUser({ ...data.user, type: "candidate" });
            navigate("/dashboard");
          }
        }, 1500);
      }
    } catch (error) {
      console.error("Candidate login error:", error);
      setMessage("⚠️ Connection error. Please try again.");
    }
  };

  return (
    <div className="login-page">
      <div className="auth-container">
        <div className="card">
          <h2>{isSignup ? "Create Candidate Account" : "Candidate Login"}</h2>

          {message && (
            <p className={`message ${message.includes("✅") ? "success" : "error"}`}>
              {message}
            </p>
          )}

          <form onSubmit={handleSubmit}>
            {isSignup && (
              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            )}
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit">{isSignup ? "Sign Up" : "Login"}</button>
          </form>

          <p className="switch-text">
            {isSignup ? "Already have an account?" : "Don't have an account?"}
            <button className="switch-button" onClick={() => setIsSignup(!isSignup)}>
              {isSignup ? "Login" : "Sign Up"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;


