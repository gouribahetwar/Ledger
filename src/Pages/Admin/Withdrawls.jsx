import React, { useState, useEffect } from "react";
import Sidebar from "../../Components/Sidebar";
import { read, write } from "../../utils/dummyData";

export default function Withdrawals() {
  const [withdrawals, setWithdrawals] = useState([]);
  const [filteredWithdrawals, setFilteredWithdrawals] = useState([]);
  const [users, setUsers] = useState([]);
  const [filters, setFilters] = useState({
    status: '',
    userId: '',
    dateFrom: '',
    dateTo: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [withdrawals, filters]);

  const loadData = () => {
    const wds = read("WITHDRAWALS") || [];
    const allUsers = read("USERS") || [];
    setWithdrawals(wds);
    setUsers(allUsers);
  };

  const applyFilters = () => {
    let filtered = [...withdrawals];

    if (filters.status) {
      filtered = filtered.filter(w => w.status === filters.status);
    }

    if (filters.userId) {
      filtered = filtered.filter(w => 
        w.userId.toLowerCase().includes(filters.userId.toLowerCase())
      );
    }

    if (filters.dateFrom) {
      filtered = filtered.filter(w => w.date >= filters.dateFrom);
    }

    if (filters.dateTo) {
      filtered = filtered.filter(w => w.date <= filters.dateTo);
    }

    setFilteredWithdrawals(filtered.reverse());
  };

  const updateStatus = (id, status) => {
    if (!confirm(`Are you sure you want to ${status} this withdrawal request?`)) return;
    
    const updatedWithdrawals = withdrawals.map(w => 
      w.id === id ? { ...w, status, processedDate: new Date().toISOString().split('T')[0] } : w
    );
    
    setWithdrawals(updatedWithdrawals);
    write("WITHDRAWALS", updatedWithdrawals);
  };

  const handleFilterChange = (field, value) => {
    setFilters({
      ...filters,
      [field]: value
    });
  };

  const clearFilters = () => {
    setFilters({
      status: '',
      userId: '',
      dateFrom: '',
      dateTo: ''
    });
  };

  const getUserName = (userId) => {
    const user = users.find(u => u.userId === userId);
    return user ? user.name : userId;
  };

  const totalAmount = filteredWithdrawals.reduce((sum, w) => sum + w.amount, 0);
  const pendingAmount = filteredWithdrawals.filter(w => w.status === 'pending').reduce((sum, w) => sum + w.amount, 0);
  const approvedAmount = filteredWithdrawals.filter(w => w.status === 'approved').reduce((sum, w) => sum + w.amount, 0);
  const rejectedAmount = filteredWithdrawals.filter(w => w.status === 'rejected').reduce((sum, w) => sum + w.amount, 0);

  return (
    <div>
      <div className="topbar">
        <div className="logo">Ledger - Admin</div>
        <div>Withdrawal Management</div>
      </div>
      
      <div className="layout container">
        <Sidebar role="admin" />
        <div className="content">
          <h2>Withdrawal History & Management</h2>
          
          {/* Statistics */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginBottom: '20px' }}>
            <div className="card">
              <h4>Total Requests</h4>
              <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#2563eb' }}>{filteredWithdrawals.length}</p>
            </div>
            <div className="card">
              <h4>Pending Amount</h4>
              <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#f59e0b' }}>₹ {pendingAmount.toLocaleString()}</p>
            </div>
            <div className="card">
              <h4>Approved Amount</h4>
              <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#059669' }}>₹ {approvedAmount.toLocaleString()}</p>
            </div>
            <div className="card">
              <h4>Rejected Amount</h4>
              <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#dc2626' }}>₹ {rejectedAmount.toLocaleString()}</p>
            </div>
          </div>

          {/* Filters */}
          <div className="card">
            <h3>Filter Withdrawal Requests</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginBottom: '15px' }}>
              <div className="form-row">
                <label>Status</label>
                <select
                  className="input"
                  value={filters.status}
                  onChange={(e) => handleFilterChange('status', e.target.value)}
                >
                  <option value="">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
              
              <div className="form-row">
                <label>User ID</label>
                <input
                  type="text"
                  className="input"
                  placeholder="Search by user ID..."
                  value={filters.userId}
                  onChange={(e) => handleFilterChange('userId', e.target.value)}
                />
              </div>
              
              <div className="form-row">
                <label>From Date</label>
                <input
                  type="date"
                  className="input"
                  value={filters.dateFrom}
                  onChange={(e) => handleFilterChange('dateFrom', e.target.value)}
                />
              </div>
              
              <div className="form-row">
                <label>To Date</label>
                <input
                  type="date"
                  className="input"
                  value={filters.dateTo}
                  onChange={(e) => handleFilterChange('dateTo', e.target.value)}
                />
              </div>
            </div>
            
            <button 
              className="btn btn-ghost"
              onClick={clearFilters}
            >
              Clear Filters
            </button>
          </div>

          {/* Withdrawals Table */}
          <div className="card">
            <h3>Withdrawal Requests</h3>
            <div style={{ overflowX: 'auto' }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Request ID</th>
                    <th>User Details</th>
                    <th>Amount</th>
                    <th>Request Date</th>
                    <th>Status</th>
                    <th>Processed Date</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredWithdrawals.map(withdrawal => (
                    <tr key={withdrawal.id}>
                      <td><code>{withdrawal.id}</code></td>
                      <td>
                        <div>
                          <strong>{getUserName(withdrawal.userId)}</strong>
                          <br />
                          <small style={{ color: '#6b7280' }}>ID: {withdrawal.userId}</small>
                        </div>
                      </td>
                      <td>
                        <span style={{ fontSize: '16px', fontWeight: 'bold', color: '#dc2626' }}>
                          ₹ {withdrawal.amount.toLocaleString()}
                        </span>
                      </td>
                      <td>{withdrawal.date}</td>
                      <td>
                        <span className={`badge ${
                          withdrawal.status === 'pending' ? 'badge-pending' : 
                          withdrawal.status === 'approved' ? 'badge-approved' : 
                          'badge-rejected'
                        }`}>
                          {withdrawal.status.toUpperCase()}
                        </span>
                      </td>
                      <td>{withdrawal.processedDate || '-'}</td>
                      <td>
                        {withdrawal.status === 'pending' ? (
                          <div style={{ display: 'flex', gap: '5px' }}>
                            <button 
                              className="btn btn-primary"
                              onClick={() => updateStatus(withdrawal.id, 'approved')}
                              style={{ fontSize: '12px', padding: '4px 8px', background: '#059669' }}
                            >
                              Approve
                            </button>
                            <button 
                              className="btn"
                              onClick={() => updateStatus(withdrawal.id, 'rejected')}
                              style={{ fontSize: '12px', padding: '4px 8px', background: '#dc2626', color: 'white' }}
                            >
                              Reject
                            </button>
                          </div>
                        ) : (
                          <span style={{ color: '#6b7280', fontSize: '12px' }}>
                            {withdrawal.status === 'approved' ? 'Processed' : 'Declined'}
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              
              {filteredWithdrawals.length === 0 && (
                <div className="center" style={{ padding: '40px' }}>
                  <p>No withdrawal requests found matching the current filters</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}