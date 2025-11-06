import React, { useState, useEffect } from "react";
import Sidebar from "../../Components/Sidebar";
import { read, write } from "../../utils/dummyData";

export default function UsersList() {
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);

  useEffect(() => {
    loadUsers();
  }, []);

  useEffect(() => {
    const filtered = users.filter(user => 
      user.role === 'user' && (
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.userId.toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
    setFilteredUsers(filtered);
  }, [users, searchTerm]);

  const loadUsers = () => {
    const allUsers = read("USERS") || [];
    setUsers(allUsers);
  };

  const deleteUser = (id) => {
    if (!confirm("Are you sure you want to delete this user?")) return;
    
    const updatedUsers = users.filter(u => u.id !== id);
    setUsers(updatedUsers);
    write("USERS", updatedUsers);
  };

  const handleEditUser = (user) => {
    setSelectedUser({ ...user });
    setShowEditModal(true);
  };

  const handleUpdateUser = (e) => {
    e.preventDefault();
    
    const updatedUsers = users.map(u => 
      u.id === selectedUser.id ? selectedUser : u
    );
    
    setUsers(updatedUsers);
    write("USERS", updatedUsers);
    setShowEditModal(false);
    setSelectedUser(null);
  };

  const handleInputChange = (field, value) => {
    setSelectedUser({
      ...selectedUser,
      [field]: value
    });
  };

  const totalInvestment = filteredUsers.reduce((sum, user) => sum + (user.investedAmount || 0), 0);
  const totalEarnings = filteredUsers.reduce((sum, user) => sum + (user.earnings?.monthly || 0), 0);

  return (
    <div>
      <div className="topbar">
        <div className="logo">Ledger - Admin</div>
        <div>Users Management</div>
      </div>

      <div className="layout container">
        <Sidebar role="admin" />
        <div className="content">
          <h2>All Users</h2>
          
          {/* Stats */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginBottom: '20px' }}>
            <div className="card">
              <h4>Total Users</h4>
              <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#2563eb' }}>{filteredUsers.length}</p>
            </div>
            <div className="card">
              <h4>Total Investment</h4>
              <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#059669' }}>₹ {totalInvestment.toLocaleString()}</p>
            </div>
            <div className="card">
              <h4>Total Monthly Earnings</h4>
              <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#7c3aed' }}>₹ {totalEarnings.toLocaleString()}</p>
            </div>
          </div>

          {/* Search */}
          <div className="card">
            <div className="form-row">
              <label>Search Users</label>
              <input
                type="text"
                className="input"
                placeholder="Search by name, email, or user ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Users Table */}
          <div className="card">
            <div style={{ overflowX: 'auto' }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Mobile</th>
                    <th>User ID</th>
                    <th>Invested Amount</th>
                    <th>Daily Earning</th>
                    <th>Monthly Earning</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredUsers.map(user => (
                    <tr key={user.id}>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>{user.mobile}</td>
                      <td>{user.userId}</td>
                      <td>₹ {(user.investedAmount || 0).toLocaleString()}</td>
                      <td>₹ {(user.earnings?.daily || 0).toLocaleString()}</td>
                      <td>₹ {(user.earnings?.monthly || 0).toLocaleString()}</td>
                      <td>
                        <div style={{ display: 'flex', gap: '5px' }}>
                          <button 
                            className="btn btn-ghost" 
                            onClick={() => handleEditUser(user)}
                            style={{ fontSize: '12px', padding: '4px 8px' }}
                          >
                            Edit
                          </button>
                          <button 
                            className="btn" 
                            onClick={() => deleteUser(user.id)}
                            style={{ fontSize: '12px', padding: '4px 8px', background: '#dc2626', color: 'white' }}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              
              {filteredUsers.length === 0 && (
                <div className="center" style={{ padding: '40px' }}>
                  <p>No users found</p>
                </div>
              )}
            </div>
          </div>

          {/* Edit User Modal */}
          {showEditModal && selectedUser && (
            <div className="modal-backdrop">
              <div className="modal" style={{ width: '500px' }}>
                <h3>Edit User</h3>
                <form onSubmit={handleUpdateUser}>
                  <div className="form-row">
                    <label>Name</label>
                    <input
                      type="text"
                      className="input"
                      value={selectedUser.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      required
                    />
                  </div>
                  
                  <div className="form-row">
                    <label>Email</label>
                    <input
                      type="email"
                      className="input"
                      value={selectedUser.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      required
                    />
                  </div>
                  
                  <div className="form-row">
                    <label>Mobile</label>
                    <input
                      type="text"
                      className="input"
                      value={selectedUser.mobile}
                      onChange={(e) => handleInputChange('mobile', e.target.value)}
                      required
                    />
                  </div>
                  
                  <div className="form-row">
                    <label>Invested Amount (₹)</label>
                    <input
                      type="number"
                      className="input"
                      value={selectedUser.investedAmount || 0}
                      onChange={(e) => handleInputChange('investedAmount', parseInt(e.target.value) || 0)}
                    />
                  </div>
                  
                  <div className="form-row">
                    <label>Daily Earning (₹)</label>
                    <input
                      type="number"
                      className="input"
                      value={selectedUser.earnings?.daily || 0}
                      onChange={(e) => handleInputChange('earnings', { 
                        ...selectedUser.earnings, 
                        daily: parseFloat(e.target.value) || 0,
                        monthly: (parseFloat(e.target.value) || 0) * 30
                      })}
                    />
                  </div>
                  
                  <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                    <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                      Update User
                    </button>
                    <button 
                      type="button" 
                      className="btn btn-ghost" 
                      onClick={() => setShowEditModal(false)}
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