// src/components/Registration/validation.js

export function validateRegistration(formData) {
  const errors = {};

  if (!formData.name.trim()) {
    errors.name = 'name is required';
  } else if (formData.name.length < 3) {
    errors.name = 'name must be at least 3 characters';
  }

  if (!formData.email) {
    errors.email = 'Email is required';
  } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
    errors.email = 'Email is invalid';
  }

  if (!formData.password) {
    errors.password = 'Password is required';
  } else if (formData.password.length < 6) {
    errors.password = 'Password must be at least 6 characters';
  }

  if (!formData.role.trim()) {
    errors.role = 'role is required';
  } else if (formData.role.length < 3) {
    errors.role = 'role must be at least 3 characters';
  }
  return errors;
}
