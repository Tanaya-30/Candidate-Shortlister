import React from 'react';
import { useNavigate } from 'react-router-dom';
import './LoginOptions.css';

const LoginOptions = () => {
  const navigate = useNavigate();

  return (
    <div className="login-container">
      {/* Left Side Content */}
      <div className="intro">
        <h1 className="intro-heading">Welcome to the Future of Recruitment</h1>
        <p>
          Our platform revolutionizes hiring with seamless, efficient, and data-driven tools that simplify recruitment.
        </p>
        <p>
          Whether you're an HR professional seeking top talent or a candidate chasing your dream role, we’ve got the tech and experience to help you succeed.
        </p>
        <p>
          Step into a smarter ecosystem where innovation meets opportunity — join our community today.
        </p>
      </div>

      {/* Right Side Login Card */}
      <div className="login-card glass">
        <p className="select-login-type">Please select login type</p>
        <button className="login-btn hr" onClick={() => navigate('/login/hr')}>
          HR Login
        </button>
        <button className="login-btn candidate" onClick={() => navigate('/login/candidate')}>
          Candidate Login
        </button>
      </div>
    </div>
  );
};

export default LoginOptions;
