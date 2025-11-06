import React, { useState, useEffect } from "react";
import Sidebar from "../../Components/Sidebar";
import { read, write } from "../../utils/dummyData";

export default function Packages() {
  const [packages, setPackages] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [editingPackage, setEditingPackage] = useState(null);
  const [packageForm, setPackageForm] = useState({
    name: '',
    amount: '',
    userShare: 60,
    adminShare: 40,
    timeFrame: ''
  });

  useEffect(() => {
    loadPackages();
  }, []);

  const loadPackages = () => {
    const pkgs = read("PACKAGES") || [];
    setPackages(pkgs);
  };

  const handleInputChange = (field, value) => {
    setPackageForm({
      ...packageForm,
      [field]: value
    });
    
    // Auto-calculate admin share when user share changes
    if (field === 'userShare') {
      setPackageForm(prev => ({
        ...prev,
        userShare: value,
        adminShare: 100 - value
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (packageForm.userShare + packageForm.adminShare !== 100) {
      alert('User share and Admin share must total 100%');
      return;
    }
    
    const packageData = {
      id: editingPackage ? editingPackage.id : `pkg${Date.now()}`,
      name: packageForm.name,
      amount: parseInt(packageForm.amount),
      userShare: parseInt(packageForm.userShare),
      adminShare: parseInt(packageForm.adminShare),
      timeFrame: parseInt(packageForm.timeFrame)
    };
    
    let updatedPackages;
    if (editingPackage) {
      updatedPackages = packages.map(p => p.id === editingPackage.id ? packageData : p);
    } else {
      updatedPackages = [...packages, packageData];
    }
    
    setPackages(updatedPackages);
    write("PACKAGES", updatedPackages);
    
    resetForm();
  };

  const resetForm = () => {
    setPackageForm({
      name: '',
      amount: '',
      userShare: 60,
      adminShare: 40,
      timeFrame: ''
    });
    setShowAddModal(false);
    setEditingPackage(null);
  };

  const handleEdit = (pkg) => {
    setPackageForm({
      name: pkg.name,
      amount: pkg.amount.toString(),
      userShare: pkg.userShare,
      adminShare: pkg.adminShare,
      timeFrame: pkg.timeFrame.toString()
    });
    setEditingPackage(pkg);
    setShowAddModal(true);
  };

  const handleDelete = (id) => {
    if (!confirm('Are you sure you want to delete this package?')) return;
    
    const updatedPackages = packages.filter(p => p.id !== id);
    setPackages(updatedPackages);
    write("PACKAGES", updatedPackages);
  };

  return (
    <div>
      <div className="topbar">
        <div className="logo">Ledger - Admin</div>
        <div>Packages Management</div>
      </div>
      
      <div className="layout container">
        <Sidebar role="admin" />
        <div className="content">
          <h2>Investment Packages</h2>
          
          {/* Add Package Button */}
          <div className="card">
            <div className="space-between">
              <div>
                <h3>Manage Packages</h3>
                <p className="small-muted">Create and manage investment packages with user/admin profit sharing</p>
              </div>
              <button 
                className="btn btn-primary"
                onClick={() => setShowAddModal(true)}
              >
                Add New Package
              </button>
            </div>
          </div>

          {/* Packages List */}
          <div className="card">
            <h3>Available Packages ({packages.length})</h3>
            <div style={{ overflowX: 'auto' }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Package Name</th>
                    <th>Investment Amount</th>
                    <th>User Share</th>
                    <th>Admin Share</th>
                    <th>Time Frame</th>
                    <th>Daily Return (User)</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {packages.map(pkg => (
                    <tr key={pkg.id}>
                      <td><strong>{pkg.name}</strong></td>
                      <td>₹ {pkg.amount.toLocaleString()}</td>
                      <td>
                        <span className="badge badge-approved">{pkg.userShare}%</span>
                      </td>
                      <td>
                        <span className="badge badge-pending">{pkg.adminShare}%</span>
                      </td>
                      <td>{pkg.timeFrame} days</td>
                      <td>₹ {((pkg.amount * pkg.userShare / 100) / pkg.timeFrame).toFixed(2)}</td>
                      <td>
                        <div style={{ display: 'flex', gap: '5px' }}>
                          <button 
                            className="btn btn-ghost"
                            onClick={() => handleEdit(pkg)}
                            style={{ fontSize: '12px', padding: '4px 8px' }}
                          >
                            Edit
                          </button>
                          <button 
                            className="btn"
                            onClick={() => handleDelete(pkg.id)}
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
              
              {packages.length === 0 && (
                <div className="center" style={{ padding: '40px' }}>
                  <p>No packages available. Create your first package!</p>
                </div>
              )}
            </div>
          </div>

          {/* Package Statistics */}
          <div className="card">
            <h3>Package Statistics</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
              <div style={{ textAlign: 'center', padding: '15px', background: '#f8fafc', borderRadius: '8px' }}>
                <h4>Total Packages</h4>
                <p style={{ fontSize: '24px', fontWeight: 'bold', color: '#2563eb' }}>{packages.length}</p>
              </div>
              <div style={{ textAlign: 'center', padding: '15px', background: '#f0fdf4', borderRadius: '8px' }}>
                <h4>Min Investment</h4>
                <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#059669' }}>
                  ₹ {packages.length > 0 ? Math.min(...packages.map(p => p.amount)).toLocaleString() : 0}
                </p>
              </div>
              <div style={{ textAlign: 'center', padding: '15px', background: '#fefce8', borderRadius: '8px' }}>
                <h4>Max Investment</h4>
                <p style={{ fontSize: '20px', fontWeight: 'bold', color: '#ca8a04' }}>
                  ₹ {packages.length > 0 ? Math.max(...packages.map(p => p.amount)).toLocaleString() : 0}
                </p>
              </div>
            </div>
          </div>

          {/* Add/Edit Package Modal */}
          {showAddModal && (
            <div className="modal-backdrop">
              <div className="modal" style={{ width: '500px' }}>
                <h3>{editingPackage ? 'Edit Package' : 'Add New Package'}</h3>
                <form onSubmit={handleSubmit}>
                  <div className="form-row">
                    <label>Package Name</label>
                    <input
                      type="text"
                      className="input"
                      placeholder="e.g., Starter Plan, Premium Plan"
                      value={packageForm.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      required
                    />
                  </div>
                  
                  <div className="form-row">
                    <label>Investment Amount (₹)</label>
                    <input
                      type="number"
                      className="input"
                      placeholder="e.g., 10000"
                      value={packageForm.amount}
                      onChange={(e) => handleInputChange('amount', e.target.value)}
                      required
                    />
                  </div>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                    <div className="form-row">
                      <label>User Share (%)</label>
                      <input
                        type="number"
                        className="input"
                        min="0"
                        max="100"
                        value={packageForm.userShare}
                        onChange={(e) => handleInputChange('userShare', parseInt(e.target.value) || 0)}
                        required
                      />
                    </div>
                    
                    <div className="form-row">
                      <label>Admin Share (%)</label>
                      <input
                        type="number"
                        className="input"
                        min="0"
                        max="100"
                        value={packageForm.adminShare}
                        onChange={(e) => handleInputChange('adminShare', parseInt(e.target.value) || 0)}
                        required
                      />
                    </div>
                  </div>
                  
                  <div className="form-row">
                    <label>Time Frame (days)</label>
                    <input
                      type="number"
                      className="input"
                      placeholder="e.g., 30, 90, 365"
                      value={packageForm.timeFrame}
                      onChange={(e) => handleInputChange('timeFrame', e.target.value)}
                      required
                    />
                  </div>
                  
                  {packageForm.amount && packageForm.timeFrame && (
                    <div style={{ background: '#f8fafc', padding: '15px', borderRadius: '8px', marginBottom: '15px' }}>
                      <h4>Package Preview</h4>
                      <p><strong>Daily Return (User):</strong> ₹ {((packageForm.amount * packageForm.userShare / 100) / packageForm.timeFrame).toFixed(2)}</p>
                      <p><strong>Total User Profit:</strong> ₹ {(packageForm.amount * packageForm.userShare / 100).toFixed(2)}</p>
                      <p><strong>Total Admin Profit:</strong> ₹ {(packageForm.amount * packageForm.adminShare / 100).toFixed(2)}</p>
                    </div>
                  )}
                  
                  <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
                    <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>
                      {editingPackage ? 'Update Package' : 'Add Package'}
                    </button>
                    <button 
                      type="button" 
                      className="btn btn-ghost" 
                      onClick={resetForm}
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