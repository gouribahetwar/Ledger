import React, { useState, useEffect } from "react";
import Sidebar from "../../Components/Sidebar";
import { read, write } from "../../utils/dummyData";

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [packages, setPackages] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [withdrawals, setWithdrawals] = useState([]);
  const [showAddPackage, setShowAddPackage] = useState(false);
  const [showFundsDistribution, setShowFundsDistribution] = useState(false);
  
  const [packageForm, setPackageForm] = useState({
    name: '',
    amount: '',
    timeFrame: ''
  });

  const [distributionForm, setDistributionForm] = useState({
    percentage: '',
    selectedUsers: []
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = () => {
    setUsers(read("USERS") || []);
    setPackages(read("PACKAGES") || []);
    setTransactions(read("TRANSACTIONS") || []);
    setWithdrawals(read("WITHDRAWALS") || []);
  };

  const totalUsers = users.filter(u => u.role === 'user').length;
  const totalInvestment = users.reduce((s, u) => s + (u.investedAmount || 0), 0);
  const pendingWithdrawals = withdrawals.filter(w => w.status === "pending").reduce((s, w) => s + w.amount, 0);
  const totalEarnings = users.reduce((s, u) => s + (u.earnings?.monthly || 0), 0);

  const handleAddPackage = (e) => {
    e.preventDefault();
    
    const newPackage = {
      id: `pkg${Date.now()}`,
      name: packageForm.name,
      amount: parseInt(packageForm.amount),
      userShare: 60,
      adminShare: 40,
      timeFrame: parseInt(packageForm.timeFrame)
    };
    
    const updatedPackages = [...packages, newPackage];
    setPackages(updatedPackages);
    write("PACKAGES", updatedPackages);
    
    setPackageForm({ name: '', amount: '', timeFrame: '' });
    setShowAddPackage(false);
  };

  const handleFundsDistribution = (e) => {
    e.preventDefault();
    
    const percentage = parseFloat(distributionForm.percentage);
    const selectedUserIds = distributionForm.selectedUsers;
    
    if (selectedUserIds.length === 0) {
      alert('Please select at least one user');
      return;
    }
    
    const updatedUsers = users.map(user => {
      if (selectedUserIds.includes(user.id) && user.role === 'user') {
        const dailyEarning = (user.investedAmount * percentage) / 100;
        const monthlyEarning = dailyEarning * 30;
        
        return {
          ...user,
          earnings: {
            daily: dailyEarning,
            monthly: monthlyEarning
          }
        };
      }
      return user;
    });
    
    setUsers(updatedUsers);
    write("USERS", updatedUsers);
    
    // Add transaction records
    const newTransactions = selectedUserIds.map(userId => ({
      id: `t${Date.now()}_${userId}`,
      userId,
      amount: (users.find(u => u.id === userId)?.investedAmount || 0) * percentage / 100,
      type: 'credit',
      date: new Date().toISOString().split('T')[0],
      description: `Daily funds distribution (${percentage}%)`
    }));
    
    const updatedTransactions = [...transactions, ...newTransactions];
    setTransactions(updatedTransactions);
    write("TRANSACTIONS", updatedTransactions);
    
    setDistributionForm({ percentage: '', selectedUsers: [] });
    setShowFundsDistribution(false);
  };

  const handleUserSelection = (userId) => {
    const isSelected = distributionForm.selectedUsers.includes(userId);
    const updatedSelection = isSelected
      ? distributionForm.selectedUsers.filter(id => id !== userId)
      : [...distributionForm.selectedUsers, userId];
    
    setDistributionForm({
      ...distributionForm,
      selectedUsers: updatedSelection
    });
  };

  return (
    <div>
      <div className="topbar">
        <div className="logo">Ledger - Admin</div>
        <div>Admin Panel</div>
      </div>

      <div className="layout container">
        <Sidebar role="admin" />

        <div className="content">
          <h2 style={{ marginBottom: 20 }}>Admin Dashboard</h2>

          {/* Stats Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginBottom: '25px' }}>
            <div className="card">
              <h3>Total Users</h3>
              <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#2563eb' }}>{totalUsers}</p>
            </div>
            <div className="card">
              <h3>Total Investment</h3>
              <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#059669' }}>₹ {totalInvestment.toLocaleString()}</p>
            </div>
            <div className="card">
              <h3>Pending Withdrawals</h3>
              <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#dc2626' }}>₹ {pendingWithdrawals.toLocaleString()}</p>
            </div>
            <div className="card">
              <h3>Total Earnings</h3>
              <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#7c3aed' }}>₹ {totalEarnings.toLocaleString()}</p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card">
            <h3>Quick Actions</h3>
            <div style={{ display: 'flex', gap: '10px', marginTop: '15px', flexWrap: 'wrap' }}>
              <button 
                className="btn btn-primary"
                onClick={() => setShowAddPackage(true)}
              >
                Add Package
              </button>
              <button 
                className="btn btn-primary"
                onClick={() => setShowFundsDistribution(true)}
              >
                Distribute Funds
              </button>
            </div>
          </div>

          {/* Recent Transactions */}
          <div className="card">
            <h3>Recent Transactions</h3>
            <div style={{ maxHeight: '300px', overflowY: 'auto' }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>User ID</th>
                    <th>Type</th>
                    <th>Amount</th>
                    <th>Date</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  {transactions.slice().reverse().slice(0, 10).map(t => (
                    <tr key={t.id}>
                      <td>{t.userId}</td>
                      <td>
                        <span className={`badge ${t.type === 'credit' ? 'badge-approved' : 'badge-pending'}`}>
                          {t.type}
                        </span>
                      </td>
                      <td>₹{t.amount}</td>
                      <td>{t.date}</td>
                      <td>{t.description || '-'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Add Package Modal */}
          {showAddPackage && (
            <div className="modal-backdrop">
              <div className="modal">
                <h3>Add New Package</h3>
                <form onSubmit={handleAddPackage}>
                  <div className="form-row">
                    <label>Package Name</label>
                    <input
                      type="text"
                      className="input"
                      value={packageForm.name}
                      onChange={(e) => setPackageForm({ ...packageForm, name: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-row">
                    <label>Amount (₹)</label>
                    <input
                      type="number"
                      className="input"
                      value={packageForm.amount}
                      onChange={(e) => setPackageForm({ ...packageForm, amount: e.target.value })}
                      required
                    />
                  </div>
                  <div className="form-row">
                    <label>Time Frame (days)</label>
                    <input
                      type="number"
                      className="input"
                      value={packageForm.timeFrame}
                      onChange={(e) => setPackageForm({ ...packageForm, timeFrame: e.target.value })}
                      required
                    />
                  </div>
                  <div className="small-muted" style={{ marginBottom: '15px' }}>
                    User Share: 60% | Admin Share: 40%
                  </div>
                  <div style={{ display: 'flex', gap: '10px' }}>
                    <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                      Add Package
                    </button>
                    <button 
                      type="button" 
                      className="btn btn-ghost" 
                      onClick={() => setShowAddPackage(false)}
                      style={{ flex: 1 }}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}

          {/* Funds Distribution Modal */}
          {showFundsDistribution && (
            <div className="modal-backdrop">
              <div className="modal" style={{ width: '500px' }}>
                <h3>Daily Funds Distribution</h3>
                <form onSubmit={handleFundsDistribution}>
                  <div className="form-row">
                    <label>Distribution Percentage (%)</label>
                    <input
                      type="number"
                      step="0.01"
                      className="input"
                      value={distributionForm.percentage}
                      onChange={(e) => setDistributionForm({ ...distributionForm, percentage: e.target.value })}
                      required
                    />
                  </div>
                  
                  <div className="form-row">
                    <label>Select Users</label>
                    <div style={{ maxHeight: '200px', overflowY: 'auto', border: '1px solid #e5e7eb', borderRadius: '6px', padding: '10px' }}>
                      {users.filter(u => u.role === 'user').map(user => (
                        <div key={user.id} style={{ display: 'flex', alignItems: 'center', marginBottom: '8px' }}>
                          <input
                            type="checkbox"
                            id={`user-${user.id}`}
                            checked={distributionForm.selectedUsers.includes(user.id)}
                            onChange={() => handleUserSelection(user.id)}
                            style={{ marginRight: '8px' }}
                          />
                          <label htmlFor={`user-${user.id}`} style={{ flex: 1, cursor: 'pointer' }}>
                            {user.name} ({user.userId}) - ₹{user.investedAmount}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                    <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                      Distribute Funds
                    </button>
                    <button 
                      type="button" 
                      className="btn btn-ghost" 
                      onClick={() => setShowFundsDistribution(false)}
                      style={{ flex: 1 }}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}