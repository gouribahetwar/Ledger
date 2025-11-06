import React, { useState, useEffect } from "react";
import Sidebar from "../../Components/Sidebar";
import { read, write } from "../../utils/dummyData";

export default function Withdraw() {
  const [user, setUser] = useState(null);
  const [withdrawals, setWithdrawals] = useState([]);
  const [withdrawAmount, setWithdrawAmount] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    const auth = JSON.parse(localStorage.getItem("auth") || "null");
    if (!auth) return;

    const users = read("USERS") || [];
    const currentUser = users.find(u => u.id === auth.id);
    setUser(currentUser);

    const allWithdrawals = read("WITHDRAWALS") || [];
    const userWithdrawals = allWithdrawals.filter(w => w.userId === auth.userId);
    setWithdrawals(userWithdrawals);
  };

  const handleWithdrawRequest = (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const amount = parseFloat(withdrawAmount);
    
    if (!amount || amount <= 0) {
      setError('Please enter a valid amount');
      return;
    }

    if (!user) {
      setError('User not found');
      return;
    }

    // Check if user has sufficient earnings
    const availableBalance = user.earnings?.monthly || 0;
    if (amount > availableBalance) {
      setError(`Insufficient balance. Available: ₹${availableBalance.toLocaleString()}`);
      return;
    }

    // Check for minimum withdrawal amount
    if (amount < 100) {
      setError('Minimum withdrawal amount is ₹100');
      return;
    }

    // Create withdrawal request
    const newWithdrawal = {
      id: `w${Date.now()}`,
      userId: user.userId,
      amount: amount,
      status: 'pending',
      date: new Date().toISOString().split('T')[0]
    };

    const allWithdrawals = read("WITHDRAWALS") || [];
    allWithdrawals.push(newWithdrawal);
    write("WITHDRAWALS", allWithdrawals);

    setWithdrawals([...withdrawals, newWithdrawal]);
    setWithdrawAmount('');
    setSuccess('Withdrawal request submitted successfully! Admin will review your request.');
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return '#059669';
      case 'rejected': return '#dc2626';
      default: return '#f59e0b';
    }
  };

  const totalPending = withdrawals.filter(w => w.status === 'pending').reduce((sum, w) => sum + w.amount, 0);
  const totalApproved = withdrawals.filter(w => w.status === 'approved').reduce((sum, w) => sum + w.amount, 0);
  const totalRejected = withdrawals.filter(w => w.status === 'rejected').reduce((sum, w) => sum + w.amount, 0);

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div>
      <div className="topbar">
        <div className="logo">Ledger - User</div>
        <div>Withdrawal Request</div>
      </div>
      
      <div className="layout container">
        <Sidebar role="user" />
        <div className="content">
          <h2>Request Withdrawal</h2>

          {/* Balance Information */}
          <div className="card" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white', marginBottom: '20px' }}>
            <h3>Available Balance</h3>
            <p style={{ fontSize: '32px', fontWeight: 'bold', margin: '10px 0' }}>
              ₹ {(user.earnings?.monthly || 0).toLocaleString()}
            </p>
            <small>This is your available balance for withdrawal</small>
          </div>

          {/* Withdrawal Form */}
          <div className="card">
            <h3>Make Withdrawal Request</h3>
            <form onSubmit={handleWithdrawRequest}>
              <div className="form-row">
                <label>Withdrawal Amount (₹)</label>
                <input
                  type="number"
                  className="input"
                  placeholder="Enter amount to withdraw"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  min="100"
                  max={user.earnings?.monthly || 0}
                  required
                />
                <small style={{ color: '#6b7280', marginTop: '5px' }}>
                  Minimum: ₹100 | Maximum: ₹{(user.earnings?.monthly || 0).toLocaleString()}
                </small>
              </div>

              {error && (
                <div style={{ 
                  color: '#dc2626', 
                  background: '#fee2e2', 
                  padding: '10px', 
                  borderRadius: '6px', 
                  marginBottom: '15px',
                  fontSize: '14px'
                }}>
                  {error}
                </div>
              )}

              {success && (
                <div style={{ 
                  color: '#059669', 
                  background: '#dcfce7', 
                  padding: '10px', 
                  borderRadius: '6px', 
                  marginBottom: '15px',
                  fontSize: '14px'
                }}>
                  {success}
                </div>
              )}

              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={!withdrawAmount || parseFloat(withdrawAmount) > (user.earnings?.monthly || 0)}
              >
                Submit Withdrawal Request
              </button>
            </form>

            <div style={{ 
              background: '#fef3c7', 
              padding: '15px', 
              borderRadius: '8px', 
              marginTop: '20px' 
            }}>
              <h4 style={{ color: '#92400e', marginBottom: '10px' }}>Important Notes:</h4>
              <ul style={{ color: '#92400e', fontSize: '14px', paddingLeft: '20px' }}>
                <li>Minimum withdrawal amount is ₹100</li>
                <li>Withdrawal requests are processed within 24-48 hours</li>
                <li>You can only withdraw from your available earnings</li>
                <li>Admin approval is required for all withdrawals</li>
              </ul>
            </div>
          </div>

          {/* Withdrawal Statistics */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginBottom: '20px' }}>
            <div className="card">
              <h4>Pending Requests</h4>
              <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#f59e0b' }}>
                ₹ {totalPending.toLocaleString()}
              </p>
            </div>
            <div className="card">
              <h4>Approved Amount</h4>
              <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#059669' }}>
                ₹ {totalApproved.toLocaleString()}
              </p>
            </div>
            <div className="card">
              <h4>Rejected Amount</h4>
              <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#dc2626' }}>
                ₹ {totalRejected.toLocaleString()}
              </p>
            </div>
          </div>

          {/* Withdrawal History */}
          <div className="card">
            <h3>Your Withdrawal History</h3>
            <div style={{ overflowX: 'auto' }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Request ID</th>
                    <th>Amount</th>
                    <th>Request Date</th>
                    <th>Status</th>
                    <th>Processed Date</th>
                  </tr>
                </thead>
                <tbody>
                  {withdrawals.slice().reverse().map(withdrawal => (
                    <tr key={withdrawal.id}>
                      <td><code>{withdrawal.id}</code></td>
                      <td>
                        <span style={{ fontWeight: 'bold', fontSize: '16px' }}>
                          ₹ {withdrawal.amount.toLocaleString()}
                        </span>
                      </td>
                      <td>{withdrawal.date}</td>
                      <td>
                        <span 
                          className={`badge ${
                            withdrawal.status === 'pending' ? 'badge-pending' : 
                            withdrawal.status === 'approved' ? 'badge-approved' : 
                            'badge-rejected'
                          }`}
                        >
                          {withdrawal.status.toUpperCase()}
                        </span>
                      </td>
                      <td>{withdrawal.processedDate || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              
              {withdrawals.length === 0 && (
                <div className="center" style={{ padding: '40px' }}>
                  <p>No withdrawal requests yet</p>
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card">
            <h3>Quick Actions</h3>
            <div style={{ display: 'flex', gap: '15px', flexWrap: 'wrap' }}>
              <a href="/user/dashboard" className="btn btn-primary">
                Back to Dashboard
              </a>
              <a href="/user/funds" className="btn btn-ghost">
                View Funds History
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}