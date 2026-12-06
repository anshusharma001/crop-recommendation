import { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  if (!user) return null;

  const avatarKey = `admin_avatar_${user._id || user.id || user.email || "default"}`;
  const avatarUrl =
    localStorage.getItem(avatarKey) || user.avatar || user.profilePic || "";

  const handleLogout = () => {
    setMenuOpen(false);
    logout();
    navigate("/login");
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="header-inner">
        <Link to="/" className="logo" onClick={closeMenu}>
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 22V9" />
            <path d="M12 13c-4 0-6-2-6-6 4 0 6 2 6 6z" />
            <path d="M12 10c4-2 6-6 0-4-2 6-6 6z" />
          </svg>
          CropAI
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <div className={`nav-collapse ${menuOpen ? "open" : ""}`}>
          <nav className="nav-links">
            {user.role === "admin" && (
              <NavLink to="/admin" onClick={closeMenu}>
                Dashboard
              </NavLink>
            )}
            <NavLink to="/" end onClick={closeMenu}>
              Home
            </NavLink>
            <NavLink to="/about" onClick={closeMenu}>
              About
            </NavLink>
            <NavLink to="/contact" onClick={closeMenu}>
              Contact
            </NavLink>
            <NavLink to="/recommend" onClick={closeMenu}>
              Crop Recommendation
            </NavLink>
          </nav>

          <div className="header-right">
            <Link
              to="/profile"
              className="profile-link"
              aria-label="Profile"
              onClick={closeMenu}
            >
              <span className="avatar" style={{ overflow: "hidden" }}>
                {avatarUrl ? (
                  <img
                    src={avatarUrl}
                    alt={user.name || "Profile"}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                ) : (
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
                  </svg>
                )}
              </span>
              Profile
            </Link>
            <button className="btn-outline" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
