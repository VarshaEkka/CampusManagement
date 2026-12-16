
import { Link } from "react-router-dom";
import { CalendarDays, ClipboardCheck, Clock } from "lucide-react";
import { useApp } from "../../context/AppContext";
import StatsCard from "../../components/StatsCard/StatsCard";
import EventCard from "../../components/EventCard/EventCard";
import "./StudentDashboard.css";

function StudentDashboard() {
  const { events, registrations, user } = useApp();

  const myRegistrations = registrations.filter(
    reg => reg.email === user.email
  );

  const upcoming = events.filter(
    event => new Date(event.date + "T23:59:59") >= new Date()
  );

  const myUpcoming = myRegistrations.filter(reg => {
    const event = events.find(e => e.id === reg.eventId);
    return event && new Date(event.date + "T23:59:59") >= new Date();
  });

  return (
    <div className="dashboard-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">
            Welcome back, {user.name.split(" ")[0]}!
          </h1>
          <p className="page-description">
            Here's what's happening on your campus.
          </p>
        </div>

        <Link to="/events" className="primary-btn">
          Explore Events
        </Link>
      </div>

      <div className="stats-grid">
        <StatsCard
          title="Total Events"
          value={events.length}
          icon={CalendarDays}
        />
        <StatsCard
          title="My Registrations"
          value={myRegistrations.length}
          icon={ClipboardCheck}
          color="green"
        />
        <StatsCard
          title="Upcoming Events"
          value={upcoming.length}
          icon={Clock}
          color="orange"
        />
      </div>

      <div className="dashboard-section">
        <div className="section-heading">
          <div>
            <h2>My Upcoming Registrations</h2>
            <p>Events you have successfully registered for.</p>
          </div>
          <Link to="/my-registrations">View all</Link>
        </div>

        {myUpcoming.length === 0 ? (
          <div className="empty-state">
            <CalendarDays size={35} />
            <h3>No registrations yet</h3>
            <p>Explore events and register for something exciting.</p>
            <Link to="/events" className="primary-btn">
              Browse Events
            </Link>
          </div>
        ) : (
          <div className="event-grid">
            {myUpcoming.slice(0, 3).map(reg => {
              const event = events.find(e => e.id === reg.eventId);
              return event ? (
                <EventCard key={reg.id} event={event} />
              ) : null;
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default StudentDashboard;
