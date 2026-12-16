
import { Link } from "react-router-dom";
import { CalendarDays, MapPin, XCircle } from "lucide-react";
import { useApp } from "../../context/AppContext";
import "./MyRegistrations.css";

function MyRegistrations() {
  const { registrations, events, user, cancelRegistration } = useApp();

  const myRegistrations = registrations.filter(
    reg => reg.email === user.email
  );

  const handleCancel = (id) => {
    if (window.confirm("Are you sure you want to cancel this registration?")) {
      cancelRegistration(id);
    }
  };

  return (
    <div className="my-registrations-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">My Registrations</h1>
          <p className="page-description">
            Keep track of all the events you've joined.
          </p>
        </div>

        <Link to="/events" className="primary-btn">
          Explore Events
        </Link>
      </div>

      <div className="registration-list">
        {myRegistrations.length === 0 ? (
          <div className="empty-state">
            <CalendarDays size={35} />
            <h3>No registrations found</h3>
            <p>You haven't registered for any events yet.</p>
          </div>
        ) : (
          myRegistrations.map(reg => {
            const event = events.find(e => e.id === reg.eventId);

            if (!event) return null;

            const ended =
              new Date(event.date + "T23:59:59") < new Date();

            return (
              <div className="my-registration-card" key={reg.id}>
                <img src={event.image} alt={event.title} />

                <div className="my-registration-info">
                  <span className="registration-category">
                    {event.category}
                  </span>

                  <h3>{event.title}</h3>

                  <p>
                    <CalendarDays size={15} />
                    {event.date}
                  </p>

                  <p>
                    <MapPin size={15} />
                    {event.location}
                  </p>
                </div>

                <div className="registration-actions">
                  <span className={ended ? "status-ended" : "status-confirmed"}>
                    {ended ? "Completed" : "Confirmed"}
                  </span>

                  <button
                    onClick={() => handleCancel(reg.id)}
                    className="cancel-btn"
                    aria-label="Cancel registration"
                  >
                    <XCircle size={16} /> Cancel
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default MyRegistrations;
