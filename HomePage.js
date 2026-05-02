import React, { Component } from 'react';
import '../styles/App.css';

class HomePage extends Component {
  constructor(props) {
    super(props);

    this.state = {
      candidates: [],
      interviews: [],
      stats: {
        totalCandidates: 0,
        totalInterviews: 0,
        shortlisted: 0,
        scheduled: 0
      },
      isVertical: false
    };
  }

  componentDidMount() {
    this.loadData();
  }

  loadData = () => {
    // Load candidates
    fetch('http://localhost:5000/api/candidates')
      .then(response => response.json())
      .then(candidatesData => {
        // Load interviews
        fetch('http://localhost:5000/api/interviews')
          .then(response => response.json())
          .then(interviewsData => {
            const candidates = candidatesData.data || [];
            const interviews = interviewsData.data || [];

            // Calculate stats
            const shortlistedCount = candidates.filter(c => c.status === 'shortlisted').length;
            const scheduledCount = interviews.filter(i => i.status === 'scheduled').length;

            this.setState({
              candidates,
              interviews,
              stats: {
                totalCandidates: candidates.length,
                totalInterviews: interviews.length,
                shortlisted: shortlistedCount,
                scheduled: scheduledCount
              }
            });
          });
      });
  };

  toggleLayout = () => {
    this.setState({ isVertical: !this.state.isVertical });
  };

  render() {
    return (
      <div className="home-page">
        <div className="hero">
          <h1>Welcome to Recruitment System</h1>
          <p>Streamline your hiring process with ease</p>
          <div className="hero-buttons">
            <a href="/login" className="btn btn-primary">Login</a>
            <a href="/signup" className="btn btn-secondary">Signup</a>
          </div>
        </div>

        <div className="stats-container">
          <div className="stats-header">
            <h2>System Statistics</h2>
            <button onClick={this.toggleLayout} className="btn btn-secondary" style={{ fontSize: '14px', padding: '8px 16px' }}>
              {this.state.isVertical ? 'Horizontal View' : 'Vertical View'}
            </button>
          </div>
          <div className={this.state.isVertical ? 'stats-section-vertical' : 'stats-section'}>
            <div className="stat-card">
              <h3>{this.state.stats.totalCandidates}</h3>
              <p>Total Candidates</p>
            </div>
            <div className="stat-card">
              <h3>{this.state.stats.shortlisted}</h3>
              <p>Shortlisted</p>
            </div>
            <div className="stat-card">
              <h3>{this.state.stats.totalInterviews}</h3>
              <p>Interviews Scheduled</p>
            </div>
            <div className="stat-card">
              <h3>{this.state.stats.scheduled}</h3>
              <p>Pending Interviews</p>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export default HomePage;
