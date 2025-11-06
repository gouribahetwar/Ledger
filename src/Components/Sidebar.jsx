import { Link, useNavigate } from "react-router-dom";
import "./Sidebar.css";

export default function Sidebar({ role }) {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("auth");
    navigate("/");
  };

  if (role === "admin") {
    return (
      <div className="sidebar">
        <Link to="/admin/dashboard">Dashboard</Link>
        <Link to="/admin/users">Users List</Link>
        <Link to="/admin/packages">Packages</Link>
        <Link to="/admin/transactions">Transactions</Link>
        <Link to="/admin/withdrawals">Withdrawals</Link>
        <hr style={{margin:'8px 0'}}/>
        <a onClick={logout} style={{cursor:'pointer', color:'#ffb3b3'}}>Logout</a>
      </div>
    );
  }

  return (
    <div className="sidebar">
      <Link to="/user/dashboard">Dashboard</Link>
      <Link to="/user/funds">Funds History</Link>
      <Link to="/user/withdraw">Request Withdraw</Link>
      <hr style={{margin:'8px 0'}}/>
      <a onClick={logout} style={{cursor:'pointer', color:'#ffb3b3'}}>Logout</a>
    </div>
  );
}
