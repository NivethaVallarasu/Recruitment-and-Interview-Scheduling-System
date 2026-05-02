import React from 'react';
import InterviewsList from '../components/InterviewsList';

const InterviewsPage = () => {
  const role = window.localStorage.getItem('role');
  if (role !== 'admin') {
    window.location.href = '/login';
    return null;
  }

  return (
    <div className="interviews-page">
      <InterviewsList />
    </div>
  );
};

export default InterviewsPage;
