import React from 'react';
import RegistrationForm from '../components/RegistrationForm';

const RegisterPage = () => {
  return (
    <div className="register-page">
      <RegistrationForm onSuccess={() => {
        window.scrollTo(0, 0);
      }} />
    </div>
  );
};

export default RegisterPage;
