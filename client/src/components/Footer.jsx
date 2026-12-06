import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const EMAIL = "[YOUR EMAIL]";
const PHONE = "[YOUR PHONE]";
const CITY = "[YOUR CITY]";

export default function Footer() {
  const { user } = useAuth();
  if (!user) return null;

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div className="footer-cols">
          <div className="footer-about">
            <p className="footer-logo">CropAI</p>
            <p>Machine-learning crop recommendation from soil and weather data.</p>
          </div>
          {user.role !== "admin" && (
            <div>
              <p className="footer-title">Quick links</p>
              <Link to="/">Home</Link>
              <Link to="/about">About</Link>
              <Link to="/contact">Contact</Link>
              <Link to="/recommend">Crop Recommendation</Link>
            </div>
          )}
          <div>
            <p className="footer-title">Contact</p>
            <span>{EMAIL}</span>
            <span>{PHONE}</span>
            <span>{CITY}</span>
          </div>
          <div>
            <p className="footer-title">Built with</p>
            <span>React, Node.js, MongoDB</span>
            <span>Python, scikit-learn</span>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 CropAI. All rights reserved.</span>
          <span>Privacy · Terms</span>
        </div>
      </div>
    </footer>
  );
}