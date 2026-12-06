import { NavLink, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to={user.role === "admin" ? "/admin" : "/"} className="logo">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor"
            strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22V9" /><path d="M12 13c-4 0-6-2-6-6 4 0 6 2 6 6z" />
            <path d="M12 10c0-4 2-6 6-6 0 4-2 6-6 6z" />
          </svg>
          CropAI
        </Link>

        <nav className="nav-links">
          {user.role === "admin" ? (
            <NavLink to="/admin">Dashboard</NavLink>
          ) : (
            <>
              <NavLink to="/" end>Home</NavLink>
              <NavLink to="/about">About</NavLink>
              <NavLink to="/contact">Contact</NavLink>
              <NavLink to="/recommend">Crop Recommendation</NavLink>
            </>
          )}
        </nav>

        <div className="header-right">
          {user.role !== "admin" && (
            <Link to="/profile" className="profile-link" aria-label="Profile">
              <span className="avatar">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="2" strokeLinecap="round">
                  <circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
                </svg>
              </span>
              Profile
            </Link>
          )}
          <button className="btn-outline" onClick={handleLogout}>Logout</button>
        </div>
      </div>
    </header>
  );
}