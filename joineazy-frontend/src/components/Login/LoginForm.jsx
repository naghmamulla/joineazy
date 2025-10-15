import { useState } from "react";
//import authService from "../../services/authService";
import { loginUser } from "../../services/authService";

const LoginForm = ({ onLoginSuccess }) => {
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({ email: "", password: "" });

  const validate = () => {
    let valid = true;
    let newErrors = { email: "", password: "" };
    // Simple email regex and password length validation
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) {
      newErrors.email = "Enter a valid email address";
      valid = false;
    }
    if (!form.password || form.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
      valid = false;
    }
    setErrors(newErrors);
    return valid;
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    const response = await loginUser({ email: form.email, password: form.password });
 if (response?.success) {
      onLoginSuccess(response);
    } else {
      setErrors({ ...errors, password: "Invalid credentials" });
    }
  };

  return (
    <form
      className="max-w-md mx-auto p-8 bg-white shadow rounded"
      onSubmit={handleSubmit}
    >
      <div className="mb-6">
        <label className="block text-sm mb-2" htmlFor="email">Email</label>
        <input
          name="email"
          type="email"
          className={`w-full px-3 py-2 border rounded ${errors.email ? 'border-red-500' : 'border-gray-300'}`}
          value={form.email}
          onChange={handleChange}
          required
        />
        {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
      </div>
      <div className="mb-6">
        <label className="block text-sm mb-2" htmlFor="password">Password</label>
        <input
          name="password"
          type="password"
          className={`w-full px-3 py-2 border rounded ${errors.password ? 'border-red-500' : 'border-gray-300'}`}
          value={form.password}
          onChange={handleChange}
          required
        />
        {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
      </div>
      <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700">Login</button>
    </form>
  );
};

export default LoginForm;
