import React, { useState, useEffect } from 'react';

const OTPModal = ({ isOpen, onClose, onVerify, email, type = "login" }) => {
  const [otp, setOtp] = useState('');
  const [demoOtp, setDemoOtp] = useState('');
  const [timeLeft, setTimeLeft] = useState(50);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isOpen) {
      // Generate demo OTP
      const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
      setDemoOtp(generatedOtp);
      setTimeLeft(50);
      setOtp('');
      setError('');
      
      // Start countdown
      const timer = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      return () => clearInterval(timer);
    }
  }, [isOpen]);

  const handleVerify = () => {
    if (otp === demoOtp) {
      onVerify();
      onClose();
    } else {
      setError('Invalid OTP. Please try again.');
    }
  };

  const handleResend = () => {
    const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setDemoOtp(newOtp);
    setTimeLeft(50);
    setOtp('');
    setError('');
  };

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop">
      <div className="modal">
        <div className="center">
          <h3>Email Verification</h3>
          <p className="small-muted">
            We've sent a verification code to<br />
            <strong>{email}</strong>
          </p>
        </div>

        <div style={{ margin: '20px 0', padding: '15px', background: '#f8f9fa', borderRadius: '8px', border: '1px solid #e9ecef' }}>
          <div className="center">
            <strong>Demo OTP (for testing):</strong>
            <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#2563eb', margin: '8px 0' }}>
              {demoOtp}
            </div>
            <div style={{ fontSize: '12px', color: '#6b7280' }}>
              Valid for {timeLeft} seconds
            </div>
          </div>
        </div>

        <div className="form-row">
          <label>Enter OTP</label>
          <input
            type="text"
            className="input"
            placeholder="Enter 6-digit OTP"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            maxLength={6}
          />
        </div>

        {error && (
          <div style={{ color: '#dc2626', fontSize: '14px', marginBottom: '10px' }}>
            {error}
          </div>
        )}

        <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
          <button 
            className="btn btn-primary" 
            onClick={handleVerify}
            disabled={otp.length !== 6 || timeLeft === 0}
            style={{ flex: 1 }}
          >
            Verify OTP
          </button>
          <button 
            className="btn btn-ghost" 
            onClick={onClose}
            style={{ flex: 1 }}
          >
            Cancel
          </button>
        </div>

        {timeLeft > 0 ? (
          <div className="center small-muted" style={{ marginTop: '15px' }}>
            Resend OTP in {timeLeft}s
          </div>
        ) : (
          <div className="center" style={{ marginTop: '15px' }}>
            <button 
              className="btn btn-ghost" 
              onClick={handleResend}
              style={{ fontSize: '14px', padding: '6px 12px' }}
            >
              Resend OTP
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default OTPModal;