import React from 'react';
import CandidatesList from '../components/CandidatesList';

const CandidatesPage = () => {
  const role = window.localStorage.getItem('role');
  if (role !== 'admin') {
    window.location.href = '/login';
    return null;
  }

  return (
    <div className="candidates-page">
      <CandidatesList />
    </div>
  );
};

export default CandidatesPage;
