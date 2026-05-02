import React, { Component } from 'react';
import { Link } from 'react-router-dom';
import '../styles/Form.css';

class LoginPage extends Component {
  constructor(props) {
    super(props);

    this.state = {
      role: 'user',
      email: '',
      password: '',
      message: ''
    };
  }

  handleInputChange = (e) => {
    this.setState({ [e.target.name]: e.target.value, message: '' });
  };

  handleSubmit = (e) => {
    e.preventDefault();

    const { role, email, password } = this.state;
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      this.setState({ message: 'Please enter your email.' });
      return;
    }

    if (role === 'admin') {
      const adminEmail = 'admin@example.com';
      const adminPassword = 'admin123';

      if (trimmedEmail === adminEmail && password === adminPassword) {
        window.localStorage.setItem('role', 'admin');
        window.location.href = '/admin';
      } else {
        this.setState({ message: 'Invalid admin credentials.' });
      }
      return;
    }

    if (!password) {
      this.setState({ message: 'Please enter your password.' });
      return;
    }

    fetch('http://localhost:5000/api/users/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ email: trimmedEmail, password })
    })
      .then(async (response) => {
        const data = await response.json();
        if (!response.ok) {
          this.setState({ message: data.message || 'Invalid email or password.' });
          return;
        }

        const userAccount = data.data;
        window.localStorage.setItem('role', 'user');
        window.localStorage.setItem('userEmail', trimmedEmail);
        window.localStorage.setItem('userName', `${userAccount.firstName} ${userAccount.lastName}`);
        window.location.href = '/user';
      })
      .catch(() => {
        this.setState({ message: 'Unable to connect to the server. Please try again later.' });
      });
  };

  render() {
    return (
      <div className="form-container">
        <div className="form-card">
          <h2>Login</h2>
          <p>Select your role and enter the login details.</p>

          {this.state.message && (
            <div className="error-message">{this.state.message}</div>
          )}

          <form onSubmit={this.handleSubmit} className="registration-form">
            <div className="form-group">
              <label htmlFor="role">Role</label>
              <select id="role" name="role" value={this.state.role} onChange={this.handleInputChange}>
                <option value="user">User</option>
                <option value="admin">Admin</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input
                type="email"
                id="email"
                name="email"
                value={this.state.email}
                onChange={this.handleInputChange}
                placeholder="your.email@example.com"
                required
              />
            </div>

            {this.state.role === 'admin' && (
              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={this.state.password}
                  onChange={this.handleInputChange}
                  placeholder="Enter admin password"
                  required
                />
              </div>
            )}

            {this.state.role === 'user' && (
              <div className="form-group">
                <label htmlFor="password">Password</label>
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={this.state.password}
                  onChange={this.handleInputChange}
                  placeholder="Enter your password"
                  required
                />
              </div>
            )}

            <button type="submit" className="btn btn-primary">Login</button>
          </form>

          {this.state.role === 'user' && (
            <p style={{ marginTop: '16px' }}>
              New user? <Link to="/signup">Sign up here</Link>
            </p>
          )}

          {this.state.role === 'admin' && (
            <p style={{ marginTop: '16px' }}>
              Admin default: admin@example.com / admin123
            </p>
          )}
        </div>
      </div>
    );
  }
}

export default LoginPage;
