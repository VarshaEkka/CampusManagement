
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  CalendarDays,
  ClipboardList,
  Settings,
  ShieldCheck,
  PlusCircle,
  Home
} from "lucide-react";
import "./Sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-section">
        <p className="sidebar-label">MENU</p>

        <NavLink to="/" end className="sidebar-link">
          <Home size={18} />
          <span>Home</span>
        </NavLink>

        <NavLink to="/dashboard" className="sidebar-link">
          <LayoutDashboard size={18} />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/events" className="sidebar-link">
          <CalendarDays size={18} />
          <span>All Events</span>
        </NavLink>

        <NavLink to="/my-registrations" className="sidebar-link">
          <ClipboardList size={18} />
          <span>My Registrations</span>
        </NavLink>
      </div>

      <div className="sidebar-section">
        <p className="sidebar-label">ADMINISTRATION</p>

        <NavLink to="/admin" className="sidebar-link">
          <ShieldCheck size={18} />
          <span>Admin Dashboard</span>
        </NavLink>

        <NavLink to="/admin/events" className="sidebar-link">
          <PlusCircle size={18} />
          <span>Manage Events</span>
        </NavLink>
      </div>

      <div className="sidebar-bottom">
        <div className="sidebar-help">
          <Settings size={18} />
          <span>Campusly v1.0</span>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
