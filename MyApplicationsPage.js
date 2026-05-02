import React, { Component } from 'react';
import '../styles/Form.css';

class MyApplicationsPage extends Component {
  constructor(props) {
    super(props);

    this.state = {
      candidates: [],
      interviews: [],
      email: '',
      message: ''
    };
  }

  componentDidMount() {
    const role = window.localStorage.getItem('role');
    if (role !== 'user') {
      window.location.href = '/login';
    }

    const userEmail = window.localStorage.getItem('userEmail');
    if (userEmail) {
      this.loadApplicationData(userEmail);
    }
  }

  loadApplicationData = (userEmail) => {
    fetch('http://localhost:5000/api/candidates')
      .then(response => response.json())
      .then(data => {
        const myCandidates = (data.data || []).filter(c => (c.user && c.user.email === userEmail) || c.email === userEmail);

        if (myCandidates.length === 0) {
          this.setState({ candidates: [], interviews: [], message: 'No applications found.' });
          return;
        }

        fetch('http://localhost:5000/api/interviews')
          .then(response => response.json())
          .then(interviewData => {
            const interviews = (interviewData.data || []).filter(i => {
              const candidateId = i.candidateId && i.candidateId.id ? i.candidateId.id : i.candidateId;
              if (candidateId == null) return false;
              return myCandidates.some(c => c.id.toString() === candidateId.toString());
            });
            this.setState({ candidates: myCandidates, interviews, email: userEmail, message: '' });
          });
      });
  };

  render() {
    return (
      <div className="my-applications-page">
        {this.state.message && (
          <div className="form-container">
            <div className="form-card">
              <p>{this.state.message}</p>
            </div>
          </div>
        )}

        {this.state.candidates.length > 0 && (
          <div className="list-container">
            <div className="list-header">
              <h3>Your Applications</h3>
            </div>
            <div className="candidates-grid">
              {this.state.candidates.map(candidate => (
                <div key={candidate.id} className="candidate-card" style={{ marginBottom: '16px' }}>
                  <div className="card-header">
                    <h3>{(candidate.user && candidate.user.firstName) || candidate.firstName} {(candidate.user && candidate.user.lastName) || candidate.lastName}</h3>
                    <span className={`status status-${candidate.status}`}>
                      {candidate.status}
                    </span>
                  </div>
                  <div className="card-body">
                    <p><strong>Email:</strong> {(candidate.user && candidate.user.email) || candidate.email}</p>
                    {candidate.dateOfBirth && (
                      <p><strong>Date of Birth:</strong> {candidate.dateOfBirth}</p>
                    )}
                    <p><strong>Phone:</strong> {candidate.phone}</p>
                    <p><strong>Position:</strong> {candidate.position}</p>
                    <p><strong>Experience:</strong> {candidate.experience} years</p>
                    {candidate.skills && candidate.skills.length > 0 && (
                      <p><strong>Skills:</strong> {candidate.skills.join(', ')}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {this.state.interviews.length > 0 && (
          <div className="list-container">
            <div className="list-header">
              <h3>My Interviews</h3>
            </div>
            <div className="interviews-grid">
              {this.state.interviews.map(interview => (
                <div key={interview.id} className="interview-card">
                  <div className="card-header">
                    <h3>{interview.candidateName}</h3>
                  </div>
                  <div className="card-body">
                    <p><strong>Date:</strong> {new Date(interview.interviewDate).toLocaleDateString()}</p>
                    <p><strong>Time:</strong> {interview.interviewTime ? new Date('1970-01-01T' + interview.interviewTime + 'Z').toLocaleTimeString('en-US', {timeZone:'UTC',hour12:true,hour:'numeric',minute:'numeric'}) : ''}</p>
                    <p><strong>Interviewer:</strong> {interview.interviewer}</p>
                    <p><strong>Round:</strong> {interview.round}</p>
                    <p><strong>Status:</strong> {interview.status}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {this.state.candidates.length === 0 && !this.state.message && (
          <div className="form-container">
            <div className="form-card">
              <p>Loading your applications...</p>
            </div>
          </div>
        )}
      </div>
    );
  }
}

export default MyApplicationsPage;
