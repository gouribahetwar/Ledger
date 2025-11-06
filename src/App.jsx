import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

import Login from "./Pages/Auth/Login";
import Register from "./Pages/Auth/Register";
// import AdminDashboard from "./Pages/Admin/Dashboard";
import AdminDashboard from "./Pages/Admin/Dashboard";

import UsersList from "./Pages/Admin/UserList";
import Packages from "./Pages/Admin/Packages";

import Transactions from "./Pages/Admin/Transcations";

import Withdrawals from "./Pages/Admin/Withdrawls";
import UserDashboard from "./Pages/User/UserDashboard";
import FundsHistory from "./Pages/User/FundHistory";
import Withdraw from "./Pages/User/Withdraw";

function PrivateRoute({ children, role }) {
  const auth = JSON.parse(localStorage.getItem("auth") || "null");
  if (!auth) return <Navigate to="/" />;
  if (role && auth.role !== role) return <Navigate to="/" />;
  return children;
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Admin */}
        <Route
          path="/admin/dashboard"
          element={
            <PrivateRoute role="admin">
              <AdminDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/users"
          element={
            <PrivateRoute role="admin">
              <UsersList />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/packages"
          element={
            <PrivateRoute role="admin">
              <Packages />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/transactions"
          element={
            <PrivateRoute role="admin">
              <Transactions />
            </PrivateRoute>
          }
        />
        <Route
          path="/admin/withdrawals"
          element={
            <PrivateRoute role="admin">
              <Withdrawals />
            </PrivateRoute>
          }
        />

        {/* User */}
        <Route
          path="/user/dashboard"
          element={
            <PrivateRoute role="user">
              <UserDashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="/user/funds"
          element={
            <PrivateRoute role="user">
              <FundsHistory />
            </PrivateRoute>
          }
        />
        <Route
          path="/user/withdraw"
          element={
            <PrivateRoute role="user">
              <Withdraw />
            </PrivateRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}
