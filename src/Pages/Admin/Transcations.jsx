import React, { useState, useEffect } from "react";
import Sidebar from "../../Components/Sidebar";
import { read } from "../../utils/dummyData";

export default function Transactions() {
  const [transactions, setTransactions] = useState([]);
  const [filteredTransactions, setFilteredTransactions] = useState([]);
  const [filters, setFilters] = useState({
    userId: '',
    type: '',
    dateFrom: '',
    dateTo: ''
  });

  useEffect(() => {
    loadTransactions();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [transactions, filters]);

  const loadTransactions = () => {
    const txns = read("TRANSACTIONS") || [];
    setTransactions(txns);
  };

  const applyFilters = () => {
    let filtered = [...transactions];

    if (filters.userId) {
      filtered = filtered.filter(t => 
        t.userId.toLowerCase().includes(filters.userId.toLowerCase())
      );
    }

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
      userId: '',
      type: '',
      dateFrom: '',
      dateTo: ''
    });
  };

  const totalAmount = filteredTransactions.reduce((sum, t) => sum + t.amount, 0);
  const creditAmount = filteredTransactions.filter(t => t.type === 'credit').reduce((sum, t) => sum + t.amount, 0);
  const debitAmount = filteredTransactions.filter(t => t.type === 'debit').reduce((sum, t) => sum + t.amount, 0);

  return (
    <div>
      <div className="topbar">
        <div className="logo">Ledger - Admin</div>
        <div>Funds Transaction History</div>
      </div>
      
      <div className="layout container">
        <Sidebar role="admin" />
        <div className="content">
          <h2>Funds Transaction History</h2>
          
          {/* Statistics */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginBottom: '20px' }}>
            <div className="card">
              <h4>Total Transactions</h4>
              <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#2563eb' }}>{filteredTransactions.length}</p>
            </div>
            <div className="card">
              <h4>Total Amount</h4>
              <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#059669' }}>₹ {totalAmount.toLocaleString()}</p>
            </div>
            <div className="card">
              <h4>Credits</h4>
              <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#059669' }}>₹ {creditAmount.toLocaleString()}</p>
            </div>
            <div className="card">
              <h4>Debits</h4>
              <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#dc2626' }}>₹ {debitAmount.toLocaleString()}</p>
            </div>
          </div>

          {/* Filters */}
          <div className="card">
            <h3>Filter Transactions</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginBottom: '15px' }}>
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
                <label>Transaction Type</label>
                <select
                  className="input"
                  value={filters.type}
                  onChange={(e) => handleFilterChange('type', e.target.value)}
                >
                  <option value="">All Types</option>
                  <option value="credit">Credit</option>
                  <option value="debit">Debit</option>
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
            <h3>Transaction Records</h3>
            <div style={{ overflowX: 'auto' }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Transaction ID</th>
                    <th>User ID</th>
                    <th>Amount</th>
                    <th>Type</th>
                    <th>Date</th>
                    <th>Description</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredTransactions.map(transaction => (
                    <tr key={transaction.id}>
                      <td><code>{transaction.id}</code></td>
                      <td><strong>{transaction.userId}</strong></td>
                      <td>
                        <span style={{ 
                          color: transaction.type === 'credit' ? '#059669' : '#dc2626',
                          fontWeight: 'bold'
                        }}>
                          {transaction.type === 'credit' ? '+' : '-'}₹ {transaction.amount.toLocaleString()}
                        </span>
                      </td>
                      <td>
                        <span className={`badge ${transaction.type === 'credit' ? 'badge-approved' : 'badge-rejected'}`}>
                          {transaction.type.toUpperCase()}
                        </span>
                      </td>
                      <td>{transaction.date}</td>
                      <td>{transaction.description || '-'}</td>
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
        </div>
      </div>
    </div>
  );
}