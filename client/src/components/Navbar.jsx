import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  return (
    <nav className="bg-slate-800 text-white">
      <div className="container mx-auto flex items-center justify-between p-4">
        <Link to="/" className="font-bold text-lg">CareerPortal</Link>
        

          {!user ? (
            <>
              <Link to="/login" className="px-3 py-1 border rounded">Login</Link>
              <Link to="/register" className="px-3 py-1 bg-blue-600 rounded">Register</Link>
            </>
          ) : (
            <>
              {user.role === "admin" && <Link to="/admin">Admin</Link>}
              {user.role === "company" && <Link to="/company">Company</Link>}
              <Link to="/profile">{user.name}</Link>
              <button onClick={handleLogout} className="px-3 py-1 border rounded">Logout</button>
            </>
          )}
        </div>
    </nav>
  );
}
