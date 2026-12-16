
import { Link, useParams } from "react-router-dom";
import { CalendarDays, Clock, MapPin, Users } from "lucide-react";
import { useApp } from "../../context/AppContext";
import "./EventDetails.css";

function EventDetails() {
  const { id } = useParams();
  const { events, registrations, user } = useApp();

  const event = events.find(item => item.id === id);

  const alreadyRegistered = registrations.some(
    reg => reg.eventId === id && reg.email === user.email
  );

  if (!event) {
    return (
      <div className="empty-state">
        <h3>Event not found</h3>
        <Link to="/events">Back to Events</Link>
      </div>
    );
  }

  return (
    <div className="details-page">
      <Link to="/events" className="back-link">
        ← Back to Events
      </Link>

      <div className="details-card">
        <img
          className="details-image"
          src={event.image}
          alt={event.title}
        />

        <div className="details-content">
          <span className="event-category">
            {event.category}
          </span>

          <h1>{event.title}</h1>
          <p className="details-description">
            {event.description}
          </p>

          <div className="details-information">
            <div>
              <CalendarDays />
              <span>{event.date}</span>
            </div>

            <div>
              <Clock />
              <span>{event.time}</span>
            </div>

            <div>
              <MapPin />
              <span>{event.location}</span>
            </div>

            <div>
              <Users />
              <span>{event.seats} seats available (capacity)</span>
            </div>
          </div>

          {alreadyRegistered ? (
            <Link to="/my-registrations" className="secondary-btn">
              Already Registered · View Registration
            </Link>
          ) : new Date(event.date + "T23:59:59") < new Date() ? (
            <button className="primary-btn" disabled>
              Event has ended
            </button>
          ) : (
            <Link
              to={`/register/${event.id}`}
              className="primary-btn"
            >
              Register for Event
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export default EventDetails;
