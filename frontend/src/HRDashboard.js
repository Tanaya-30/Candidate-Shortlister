import React from 'react';

const HRDashboard = ({ user }) => {
  return (
    <div>
      <h1>Welcome, {user.name} ({user.company})</h1>
      <p>HR Dashboard Content</p>
    </div>
  );
};

export default HRDashboard;