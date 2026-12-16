import { Link } from "react-router-dom";
import { CalendarDays, Menu, Bell, CircleUserRound } from "lucide-react";
import "./Navbar.css";

function Navbar() {
  return (
    <header className="navbar">
      <Link to="/" className="navbar-brand">
        <div className="brand-icon">
          <CalendarDays size={21} />
        </div>
        <span>Campusly</span>
      </Link>

      <div className="navbar-right">
        <button className="navbar-icon" aria-label="Notifications">
          <Bell size={19} />
        </button>

        <div className="navbar-user">
          <div className="user-avatar">V</div>
          <div className="user-info">
            <strong>Varsha Ekka</strong>
            <span>Student</span>
          </div>
          <CircleUserRound size={18} />
        </div>
      </div>
    </header>
  );
}

export default Navbar;