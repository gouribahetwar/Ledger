import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { init, read, write } from "../../utils/dummyData";
import OTPModal from "../../Components/OTPModal";
import "./Register.css";

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    userId: '',
    password: '',
    rePassword: ''
  });
  const [showOTP, setShowOTP] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  // Initialize dummy data
  React.useEffect(() => {
    init();
  }, []);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const validateForm = () => {
    if (!formData.name || !formData.email || !formData.mobile || !formData.userId || !formData.password || !formData.rePassword) {
      return 'All fields are required';
    }
    
    if (formData.password !== formData.rePassword) {
      return 'Passwords do not match';
    }
    
    if (formData.password.length < 6) {
      return 'Password must be at least 6 characters';
    }
    
    if (!/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(formData.email)) {
      return 'Please enter a valid email';
    }
    
    if (!/^\d{10}$/.test(formData.mobile)) {
      return 'Please enter a valid 10-digit mobile number';
    }
    
    return null;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }
    
    const users = read("USERS") || [];
    
    // Check if user ID or email already exists
    const existingUser = users.find(u => u.userId === formData.userId || u.email === formData.email);
    if (existingUser) {
      setError('User ID or Email already exists');
      return;
    }
    
    setShowOTP(true);
  };

  const handleOTPVerify = () => {
    const users = read("USERS") || [];
    
    // Create new user
    const newUser = {
      id: `u${Date.now()}`,
      name: formData.name,
      email: formData.email,
      mobile: formData.mobile,
      userId: formData.userId,
      password: formData.password,
      role: 'user',
      investedAmount: 0,
      earnings: { daily: 0, monthly: 0 }
    };
    
    users.push(newUser);
    write("USERS", users);
    
    // Auto login after registration
    localStorage.setItem("auth", JSON.stringify({
      id: newUser.id,
      userId: newUser.userId,
      name: newUser.name,
      email: newUser.email,
      role: newUser.role
    }));
    
    navigate('/user/dashboard');
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2 className="title">Create Account</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>Name</label>
            <input 
              type="text" 
              name="name"
              placeholder="Enter your name" 
              value={formData.name}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Email</label>
            <input 
              type="email" 
              name="email"
              placeholder="Enter your email" 
              value={formData.email}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Mobile</label>
            <input 
              type="tel" 
              name="mobile"
              placeholder="Enter your mobile number" 
              value={formData.mobile}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="input-group">
            <label>User ID</label>
            <input 
              type="text" 
              name="userId"
              placeholder="Create a user ID" 
              value={formData.userId}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input 
              type="password" 
              name="password"
              placeholder="Create password" 
              value={formData.password}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="input-group">
            <label>Re-enter Password</label>
            <input 
              type="password" 
              name="rePassword"
              placeholder="Confirm password" 
              value={formData.rePassword}
              onChange={handleInputChange}
              required
            />
          </div>

          {error && (
            <div style={{ color: '#dc2626', fontSize: '14px', marginBottom: '15px', textAlign: 'center' }}>
              {error}
            </div>
          )}

          <button type="submit" className="register-btn">Register</button>

          <p className="login-link">
            Already have an account? <a href="/">Login</a>
          </p>
        </form>

        <OTPModal
          isOpen={showOTP}
          onClose={() => setShowOTP(false)}
          onVerify={handleOTPVerify}
          email={formData.email}
          type="register"
        />
      </div>
    </div>
  );
};

export default Register;