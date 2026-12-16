
import { Link } from "react-router-dom";
import { CalendarDays} from "lucide-react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <div className="footer-logo-icon">
              <CalendarDays size={20} />
            </div>
            <span>Campusly</span>
          </Link>

          <p>
            Discover campus events, connect with your community,
            and make every college moment memorable.
          </p>
        </div>

        <div className="footer-links">
          <h4>Explore</h4>
          <Link to="/">Home</Link>
          <Link to="/events">All Events</Link>
          <Link to="/dashboard">Student Dashboard</Link>
          <Link to="/my-registrations">My Registrations</Link>
        </div>

        <div className="footer-links">
          <h4>Administration</h4>
          <Link to="/admin">Admin Dashboard</Link>
          <Link to="/admin/events">Manage Events</Link>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} Campusly. All rights reserved.
        </p>

        <p>Made for campus communities.</p>
      </div>
    </footer>
  );
}

export default Footer;
