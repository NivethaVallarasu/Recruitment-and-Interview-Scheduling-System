import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/App.css';

const UserPage = () => {
  const role = window.localStorage.getItem('role');

  if (role !== 'user') {
    window.location.href = '/login';
    return null;
  }

  return (
    <div className="home-page">
      <div className="hero">
        <h1>User Dashboard</h1>
        <p>Use this page to apply and view your application status.</p>
        <div className="hero-buttons">
          <Link to="/register" className="btn btn-primary">Fill Application Form</Link>
          <Link to="/my-application" className="btn btn-secondary">View My Application</Link>
        </div>
      </div>
    </div>
  );
};

export default UserPage;
