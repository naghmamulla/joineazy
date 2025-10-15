// src/pages/RegistrationPage.jsx
import React, { useState } from 'react';
import RegistrationForm from '../components/Registration/RegistrationForm';
import { validateRegistration } from '../components/Registration/validation';
import { registerUser } from '../services/registrationService';

const RegistrationPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role:''
  });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleChange = e => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    const validationErrors = validateRegistration(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setServerError('');
    setSuccessMessage('');
    try {
      const result = await registerUser(formData);
      setSuccessMessage('Registration successful! You may now log in.');
      setFormData({ username: '', email: '', password: '' });
    } catch (err) {
      setServerError(err.message || 'Failed to register user');
    }
  };

  return (
    <div>
      {serverError && <p style={{color:'red'}}>{serverError}</p>}
      {successMessage && <p style={{color:'green'}}>{successMessage}</p>}
      <RegistrationForm 
        formData={formData} 
        errors={errors} 
        onChange={handleChange} 
        onSubmit={handleSubmit} 
      />
    </div>
  );
};

export default RegistrationPage;
