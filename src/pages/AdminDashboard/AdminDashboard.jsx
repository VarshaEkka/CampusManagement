
import { Link } from "react-router-dom";
import {
  CalendarDays,
  Users,
  ClipboardCheck,
  Plus,
  ArrowUpRight
} from "lucide-react";
import { useApp } from "../../context/AppContext";
import StatsCard from "../../components/StatsCard/StatsCard";
import "./AdminDashboard.css";

function AdminDashboard() {
  const { events, registrations } = useApp();

  const upcomingEvents = events.filter(
    event => new Date(event.date + "T23:59:59") >= new Date()
  );

  return (
    <div className="admin-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Admin Dashboard</h1>
          <p className="page-description">
            Manage campus activities and monitor registrations.
          </p>
        </div>

        <Link to="/admin/events" className="primary-btn">
          <Plus size={17} /> Manage Events
        </Link>
      </div>

      <div className="stats-grid">
        <StatsCard
          title="Total Events"
          value={events.length}
          icon={CalendarDays}
        />

        <StatsCard
          title="Total Registrations"
          value={registrations.length}
          icon={Users}
          color="green"
        />

        <StatsCard
          title="Upcoming Events"
          value={upcomingEvents.length}
          icon={ClipboardCheck}
          color="orange"
        />
      </div>

      <section className="admin-events-section">
        <div className="section-heading">
          <div>
            <h2>Recent Events</h2>
            <p>Overview of events in the system.</p>
          </div>

          <Link to="/admin/events">
            View all <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Event Name</th>
                <th>Category</th>
                <th>Date</th>
                <th>Registrations</th>
              </tr>
            </thead>

            <tbody>
              {events.map(event => (
                <tr key={event.id}>
                  <td>{event.title}</td>
                  <td>{event.category}</td>
                  <td>{event.date}</td>
                  <td>
                    {registrations.filter(
                      reg => reg.eventId === event.id
                    ).length}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {events.length === 0 && (
            <p className="admin-empty">No events created yet.</p>
          )}
        </div>
      </section>
    </div>
  );
}

export default AdminDashboard;
