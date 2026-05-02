import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

// Pages
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import RegisterPage from './pages/RegisterPage';
import CandidatesPage from './pages/CandidatesPage';
import InterviewsPage from './pages/InterviewsPage';
import AdminPage from './pages/AdminPage';
import UserPage from './pages/UserPage';
import MyApplicationsPage from './pages/MyApplicationsPage';

// Styles
import './styles/App.css';

function App() {
  const role = window.localStorage.getItem('role');

  const handleLogout = () => {
    window.localStorage.removeItem('role');
    window.localStorage.removeItem('userEmail');
    window.localStorage.removeItem('userName');
    window.location.href = '/login';
  };

  return (
    <Router>
      <div className="App">
        {/* Navigation Bar */}
        <nav className="navbar">
          <nav>
            <Link to="/" className="logo">
              Recruitment System
            </Link>
            <ul className="nav-links">
              <li><Link to="/">Home</Link></li>
              {!role && (
                <>
                  <li><Link to="/login">Login</Link></li>
                  <li><Link to="/signup">Signup</Link></li>
                </>
              )}
              {role === 'admin' && (
                <>
                  <li><Link to="/admin">Admin</Link></li>
                  <li><button onClick={handleLogout} className="btn btn-secondary">Logout</button></li>
                </>
              )}
              {role === 'user' && (
                <>
                  <li><Link to="/user">User</Link></li>
                  <li><Link to="/my-application">My Application</Link></li>
                  <li><button onClick={handleLogout} className="btn btn-secondary">Logout</button></li>
                </>
              )}
            </ul>
          </nav>
        </nav>

      {/* Main Content */}
        <div className="main-container">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/register" element={<RegisterPage />} />
            <Route path="/user" element={<UserPage />} />
            <Route path="/candidates" element={<CandidatesPage />} />
            <Route path="/interviews" element={<InterviewsPage />} />
            <Route path="/admin" element={<AdminPage />} />
            <Route path="/my-application" element={<MyApplicationsPage />} />
          </Routes>
        </div>

        {/* Footer */}
        <footer>
          <p>&copy; 2024 Recruitment and Interview Scheduling System. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
