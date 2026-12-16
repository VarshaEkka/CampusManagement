
import { Link } from "react-router-dom";
import { CalendarDays, MapPin, ArrowUpRight } from "lucide-react";
import "./EventCard.css";

function EventCard({ event }) {
  return (
    <article className="event-card">
      <div className="event-image">
        <img
          src={event.image || "https://placehold.co/600x400?text=Campus+Event"}
          alt={event.title}
        />
        <span className="event-category">
          {event.category}
        </span>
      </div>

      <div className="event-card-body">
        <h3>{event.title}</h3>

        <div className="event-meta">
          <CalendarDays size={15} />
          <span>{event.date}</span>
        </div>

        <div className="event-meta">
          <MapPin size={15} />
          <span>{event.location}</span>
        </div>

        <p>{event.description}</p>

        <Link to={`/events/${event.id}`} className="event-link">
          View Details <ArrowUpRight size={16} />
        </Link>
      </div>
    </article>
  );
}

export default EventCard;
