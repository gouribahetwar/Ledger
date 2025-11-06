import React, { useState, useEffect } from "react";
import Sidebar from "../../Components/Sidebar";
import { read, write } from "../../utils/dummyData";

export default function UserDashboard() {
  const [user, setUser] = useState(null);
  const [packages, setPackages] = useState([]);
  const [transactions, setTransactions] = useState([]);
  const [showInvestModal, setShowInvestModal] = useState(false);
  const [selectedPackage, setSelectedPackage] = useState(null);

  useEffect(() => {
    loadUserData();
  }, []);

  const loadUserData = () => {
    const auth = JSON.parse(localStorage.getItem("auth") || "null");
    if (!auth) return;

    const users = read("USERS") || [];
    const currentUser = users.find(u => u.id === auth.id);
    setUser(currentUser);

    const allPackages = read("PACKAGES") || [];
    setPackages(allPackages);

    const allTransactions = read("TRANSACTIONS") || [];
    const userTransactions = allTransactions.filter(t => t.userId === auth.userId);
    setTransactions(userTransactions);
  };

  const handleInvestment = (pkg) => {
    setSelectedPackage(pkg);
    setShowInvestModal(true);
  };

  const confirmInvestment = () => {
    if (!selectedPackage || !user) return;

    // Update user investment
    const users = read("USERS") || [];
    const updatedUsers = users.map(u => {
      if (u.id === user.id) {
        const newInvestedAmount = (u.investedAmount || 0) + selectedPackage.amount;
        const dailyEarning = (selectedPackage.amount * selectedPackage.userShare / 100) / selectedPackage.timeFrame;
        const monthlyEarning = dailyEarning * 30;
        
        return {
          ...u,
          investedAmount: newInvestedAmount,
          earnings: {
            daily: (u.earnings?.daily || 0) + dailyEarning,
            monthly: (u.earnings?.monthly || 0) + monthlyEarning
          }
        };
      }
      return u;
    });

    write("USERS", updatedUsers);

    // Add transaction record
    const allTransactions = read("TRANSACTIONS") || [];
    const newTransaction = {
      id: `t${Date.now()}`,
      userId: user.userId,
      amount: selectedPackage.amount,
      type: 'debit',
      date: new Date().toISOString().split('T')[0],
      description: `Investment in ${selectedPackage.name} package`
    };

    allTransactions.push(newTransaction);
    write("TRANSACTIONS", allTransactions);

    // Reload data
    loadUserData();
    setShowInvestModal(false);
    setSelectedPackage(null);
  };

  if (!user) {
    return <div>Loading...</div>;
  }

  const recentTransactions = transactions.slice().reverse().slice(0, 5);

  return (
    <div>
      <div className="topbar">
        <div className="logo">Ledger - User</div>
        <div>Welcome, {user.name}</div>
      </div>
      
      <div className="layout container">
        <Sidebar role="user" />
        <div className="content">
          <h2>Investment Dashboard</h2>

          {/* Investment Summary */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '15px', marginBottom: '25px' }}>
            <div className="card" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
              <h3>Total Investment</h3>
              <p style={{ fontSize: '28px', fontWeight: 'bold', margin: '10px 0' }}>
                ₹ {(user.investedAmount || 0).toLocaleString()}
              </p>
              <small>Your total invested amount</small>
            </div>
            
            <div className="card" style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', color: 'white' }}>
              <h3>Daily Earning</h3>
              <p style={{ fontSize: '28px', fontWeight: 'bold', margin: '10px 0' }}>
                ₹ {(user.earnings?.daily || 0).toLocaleString()}
              </p>
              <small>Your daily profit</small>
            </div>
            
            <div className="card" style={{ background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', color: 'white' }}>
              <h3>Monthly Earning</h3>
              <p style={{ fontSize: '28px', fontWeight: 'bold', margin: '10px 0' }}>
                ₹ {(user.earnings?.monthly || 0).toLocaleString()}
              </p>
              <small>Your monthly profit</small>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="card">
            <h3>Quick Actions</h3>
            <div style={{ display: 'flex', gap: '15px', marginTop: '15px', flexWrap: 'wrap' }}>
              <a href="/user/funds" className="btn btn-primary">
                View Funds History
              </a>
              <a href="/user/withdraw" className="btn btn-ghost">
                Request Withdrawal
              </a>
            </div>
          </div>

          {/* Available Investment Packages */}
          <div className="card">
            <h3>Available Investment Packages</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '15px', marginTop: '15px' }}>
              {packages.map(pkg => (
                <div key={pkg.id} style={{ 
                  border: '1px solid #e5e7eb', 
                  borderRadius: '8px', 
                  padding: '20px',
                  background: '#f8fafc'
                }}>
                  <h4 style={{ color: '#1f2937', marginBottom: '10px' }}>{pkg.name}</h4>
                  <div style={{ marginBottom: '15px' }}>
                    <p><strong>Investment:</strong> ₹ {pkg.amount.toLocaleString()}</p>
                    <p><strong>Your Share:</strong> {pkg.userShare}%</p>
                    <p><strong>Duration:</strong> {pkg.timeFrame} days</p>
                    <p><strong>Daily Return:</strong> ₹ {((pkg.amount * pkg.userShare / 100) / pkg.timeFrame).toFixed(2)}</p>
                    <p><strong>Total Profit:</strong> ₹ {(pkg.amount * pkg.userShare / 100).toFixed(2)}</p>
                  </div>
                  <button 
                    className="btn btn-primary"
                    onClick={() => handleInvestment(pkg)}
                    style={{ width: '100%' }}
                  >
                    Invest Now
                  </button>
                </div>
              ))}
            </div>
            
            {packages.length === 0 && (
              <div className="center" style={{ padding: '40px' }}>
                <p>No investment packages available at the moment</p>
              </div>
            )}
          </div>

          {/* Recent Transactions */}
          <div className="card">
            <h3>Recent Transactions</h3>
            <div style={{ overflowX: 'auto' }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Description</th>
                    <th>Type</th>
                    <th>Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {recentTransactions.map(transaction => (
                    <tr key={transaction.id}>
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
                          fontWeight: 'bold'
                        }}>
                          {transaction.type === 'credit' ? '+' : '-'}₹ {transaction.amount.toLocaleString()}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              
              {recentTransactions.length === 0 && (
                <div className="center" style={{ padding: '20px' }}>
                  <p>No transactions yet</p>
                </div>
              )}
            </div>
            
            {transactions.length > 5 && (
              <div className="center" style={{ marginTop: '15px' }}>
                <a href="/user/funds" className="btn btn-ghost">View All Transactions</a>
              </div>
            )}
          </div>

          {/* Investment Confirmation Modal */}
          {showInvestModal && selectedPackage && (
            <div className="modal-backdrop">
              <div className="modal">
                <h3>Confirm Investment</h3>
                <div style={{ marginBottom: '20px' }}>
                  <p><strong>Package:</strong> {selectedPackage.name}</p>
                  <p><strong>Investment Amount:</strong> ₹ {selectedPackage.amount.toLocaleString()}</p>
                  <p><strong>Your Share:</strong> {selectedPackage.userShare}%</p>
                  <p><strong>Duration:</strong> {selectedPackage.timeFrame} days</p>
                  <p><strong>Daily Return:</strong> ₹ {((selectedPackage.amount * selectedPackage.userShare / 100) / selectedPackage.timeFrame).toFixed(2)}</p>
                  <p><strong>Total Expected Profit:</strong> ₹ {(selectedPackage.amount * selectedPackage.userShare / 100).toFixed(2)}</p>
                </div>
                
                <div style={{ background: '#fef3c7', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
                  <p style={{ color: '#92400e', fontSize: '14px' }}>
                    <strong>Note:</strong> This is a demo investment. In a real application, this would integrate with payment gateways.
                  </p>
                </div>
                
                <div style={{ display: 'flex', gap: '10px' }}>
                  <button 
                    className="btn btn-primary" 
                    onClick={confirmInvestment}
                    style={{ flex: 1 }}
                  >
                    Confirm Investment
                  </button>
                  <button 
                    className="btn btn-ghost" 
                    onClick={() => setShowInvestModal(false)}
                    style={{ flex: 1 }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}