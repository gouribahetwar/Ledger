import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { init, read } from "../../utils/dummyData";
import OTPModal from "../../Components/OTPModal";
import "./Login.css";

const Login = () => {
  const [formData, setFormData] = useState({ userId: '', password: '' });
  const [showOTP, setShowOTP] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [pendingUser, setPendingUser] = useState(null);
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

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const users = read("USERS") || [];
    const user = users.find(u => u.userId === formData.userId && u.password === formData.password);
    
    if (user) {
      setPendingUser(user);
      setUserEmail(user.email);
      setShowOTP(true);
    } else {
      setError('Invalid User ID or Password');
    }
  };

  const handleOTPVerify = () => {
    // Store auth info
    localStorage.setItem("auth", JSON.stringify({
      id: pendingUser.id,
      userId: pendingUser.userId,
      name: pendingUser.name,
      email: pendingUser.email,
      role: pendingUser.role
    }));

    // Redirect based on role
    if (pendingUser.role === 'admin') {
      navigate('/admin/dashboard');
    } else {
      navigate('/user/dashboard');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="title">Admin / User Login</h2>
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <label>User ID</label>
            <input 
              type="text" 
              name="userId"
              placeholder="Enter your user ID" 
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
              placeholder="Enter your password" 
              value={formData.password}
              onChange={handleInputChange}
              required
            />
          </div>

          {error && (
            <div style={{ color: '#dc2626', fontSize: '14px', marginBottom: '15px', textAlign: 'center' }}>
              {error}
            </div>
          )}

          <button type="submit" className="login-btn">Login</button>

          <p className="register-link">
            Don't have an account? <a href="/register">Register</a>
          </p>
        </form>

        <OTPModal
          isOpen={showOTP}
          onClose={() => setShowOTP(false)}
          onVerify={handleOTPVerify}
          email={userEmail}
          type="login"
        />
      </div>
    </div>
  );
};

export default Login;