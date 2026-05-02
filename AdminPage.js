import React from 'react';
import AdminDashboard from '../components/AdminDashboard';

const AdminPage = () => {
  const role = window.localStorage.getItem('role');

  if (role !== 'admin') {
    window.location.href = '/login';
    return null;
  }

  return (
    <div className="admin-page">
      <AdminDashboard />
    </div>
  );
};

export default AdminPage;
