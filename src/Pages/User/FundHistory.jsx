import React, { useState, useEffect } from "react";
import Sidebar from "../../Components/Sidebar";
import { read } from "../../utils/dummyData";

export default function FundsHistory() {
  const [transactions, setTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [user, setUser] = useState(null);
  const [filters, setFilters] = useState({
    type: '',
    dateFrom: '',
    dateTo: ''
  });

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [transactions, filters]);

  const loadData = () => {
    const auth = JSON.parse(localStorage.getItem("auth") || "null");
    if (!auth) return;

    const users = read("USERS") || [];
    const currentUser = users.find(u => u.id === auth.id);
    setUser(currentUser);

    const allTransactions = read("TRANSACTIONS") || [];
    const userTransactions = allTransactions.filter(t => t.userId === auth.userId);
    setTransactions(userTransactions);
  };

  const applyFilters = () => {
    let filtered = [...transactions];

    if (filters.type) {
      filtered = filtered.filter(t => t.type === filters.type);
    }

    if (filters.dateFrom) {
      filtered = filtered.filter(t => t.date >= filters.dateFrom);
    }

    if (filters.dateTo) {
      filtered = filtered.filter(t => t.date <= filters.dateTo);
    }

    setFilteredTransactions(filtered.reverse());
  };

  const handleFilterChange = (field, value) => {
    setFilters({
      ...filters,
      [field]: value
    });
  };

  const clearFilters = () => {
    setFilters({
      type: '',
      dateFrom: '',
      dateTo: ''
    });
  };

  const totalCredits = filteredTransactions.filter(t => t.type === 'credit').reduce((sum, t) => sum + t.amount, 0);
  const totalDebits = filteredTransactions.filter(t => t.type === 'debit').reduce((sum, t) => sum + t.amount, 0);
  const netAmount = totalCredits - totalDebits;

  return (
    <div>
      <div className="topbar">
        <div className="logo">Ledger - User</div>
        <div>Funds Credit History</div>
      </div>
      
      <div className="layout container">
        <Sidebar role="user" />
        <div className="content">
          <h2>Funds Credit History</h2>
          
          {/* Summary Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginBottom: '20px' }}>
            <div className="card" style={{ background: 'linear-gradient(135deg, #10b981, #059669)', color: 'white' }}>
              <h4>Total Credits</h4>
              <p style={{ fontSize: '24px', fontWeight: 'bold', margin: '8px 0' }}>
                ₹ {totalCredits.toLocaleString()}
              </p>
              <small>Money received</small>
            </div>
            
            <div className="card" style={{ background: 'linear-gradient(135deg, #ef4444, #dc2626)', color: 'white' }}>
              <h4>Total Debits</h4>
              <p style={{ fontSize: '24px', fontWeight: 'bold', margin: '8px 0' }}>
                ₹ {totalDebits.toLocaleString()}
              </p>
              <small>Money spent</small>
            </div>
            
            <div className="card" style={{ background: 'linear-gradient(135deg, #8b5cf6, #7c3aed)', color: 'white' }}>
              <h4>Net Amount</h4>
              <p style={{ fontSize: '24px', fontWeight: 'bold', margin: '8px 0' }}>
                ₹ {netAmount.toLocaleString()}
              </p>
              <small>Credits - Debits</small>
            </div>
            
            <div className="card" style={{ background: 'linear-gradient(135deg, #06b6d4, #0891b2)', color: 'white' }}>
              <h4>Total Transactions</h4>
              <p style={{ fontSize: '24px', fontWeight: 'bold', margin: '8px 0' }}>
                {filteredTransactions.length}
              </p>
              <small>All transactions</small>
            </div>
          </div>

          {/* Current Investment Status */}
          {user && (
            <div className="card">
              <h3>Current Investment Status</h3>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
                <div>
                  <p><strong>Total Invested:</strong> ₹ {(user.investedAmount || 0).toLocaleString()}</p>
                </div>
                <div>
                  <p><strong>Daily Earning:</strong> ₹ {(user.earnings?.daily || 0).toLocaleString()}</p>
                </div>
                <div>
                  <p><strong>Monthly Earning:</strong> ₹ {(user.earnings?.monthly || 0).toLocaleString()}</p>
                </div>
              </div>
            </div>
          )}

          {/* Filters */}
          <div className="card">
            <h3>Filter Transactions</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginBottom: '15px' }}>
              <div className="form-row">
                <label>Transaction Type</label>
                <select
                  className="input"
                  value={filters.type}
                  onChange={(e) => handleFilterChange('type', e.target.value)}
                >
                  <option value="">All Types</option>
                  <option value="credit">Credits Only</option>
                  <option value="debit">Debits Only</option>
                </select>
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

          {/* Transactions Table */}
          <div className="card">
            <h3>Transaction History</h3>
            <div style={{ overflowX: 'auto' }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Transaction ID</th>
                    <th>Date</th>
                    <th>Description</th>
                    <th>Type</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTransactions.map(transaction => (
                    <tr key={transaction.id}>
                      <td><code>{transaction.id}</code></td>
                      <td>{transaction.date}</td>
                      <td>{transaction.description || 'Transaction'}</td>
                      <td>
                        <span className={`badge ${transaction.type === 'credit' ? 'badge-approved' : 'badge-pending'}`}>
                          {transaction.type.toUpperCase()}
                        </span>
                      </td>
                      <td>
                        <span style={{ 
                          color: transaction.type === 'credit' ? '#059669' : '#dc2626',
                          fontWeight: 'bold',
                          fontSize: '16px'
                        }}>
                          {transaction.type === 'credit' ? '+' : '-'}₹ {transaction.amount.toLocaleString()}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              
              {filteredTransactions.length === 0 && (
                <div className="center" style={{ padding: '40px' }}>
                  <p>No transactions found matching the current filters</p>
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
              <a href="/user/withdraw" className="btn btn-ghost">
                Request Withdrawal
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}