import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./login.css";

const HRLogin = ({ setIsLoggedIn, setUser }) => {
  const [isSignup, setIsSignup] = useState(false);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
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
        const res = await fetch("http://localhost:3000/hr/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({
                hr_name: isSignup ? name : "",
                hr_mail: email,
                hr_pass: password,
                company_name: isSignup ? company : "",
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
            setUser({ ...data.user, type: "hr" });
            navigate("/hr/dashboard");
          }
        }, 1500);
      }
    } catch (error) {
      console.error("HR login error:", error);
      setMessage("⚠️ Connection error. Please try again.");
    }
  };

  return (
    <div className="login-page">
      <div className="auth-container">
        <div className="card">
          <h2>{isSignup ? "Create HR Account" : "HR Login"}</h2>

          {message && (
            <p className={`message ${message.includes("✅") ? "success" : "error"}`}>
              {message}
            </p>
          )}

          <form onSubmit={handleSubmit}>
            {isSignup && (
              <>
                <input
                  type="text"
                  placeholder="HR Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <input
                  type="text"
                  placeholder="Company Name"
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  required
                />
              </>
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

export default HRLogin;
