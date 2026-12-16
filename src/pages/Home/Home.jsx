
import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays, Users, Sparkles } from "lucide-react";
import { useApp } from "../../context/AppContext";
import EventCard from "../../components/EventCard/EventCard";
import "./Home.css";

function Home() {
  const { events } = useApp();

  const upcomingEvents = events
    .filter(event => new Date(event.date + "T23:59:59") >= new Date())
    .slice(0, 3);

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="hero-content">
          <span className="hero-tag">
            <Sparkles size={15} /> YOUR CAMPUS, YOUR COMMUNITY
          </span>

          <h1>
            Discover events.<br />
            <span>Make memories.</span>
          </h1>

          <p>
            Explore exciting campus events, connect with students
            and never miss an opportunity to learn, grow and have fun.
          </p>

          <div className="hero-buttons">
            <Link to="/events" className="primary-btn">
              Explore Events <ArrowRight size={17} />
            </Link>
            <Link to="/dashboard" className="secondary-btn">
              Student Dashboard
            </Link>
          </div>

          <div className="hero-features">
            <span><CalendarDays size={16} /> Easy Registration</span>
            <span><Users size={16} /> Student Community</span>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1523580494863-6f3031224c94"
            alt="Students attending a university event"
          />
        </div>
      </section>

      <section className="home-events">
        <div className="section-heading">
          <div>
            <h2>Upcoming Events</h2>
            <p>Discover what's happening around your campus.</p>
          </div>

          <Link to="/events">
            View all events <ArrowRight size={16} />
          </Link>
        </div>

        <div className="event-grid">
          {upcomingEvents.length ? (
            upcomingEvents.map(event => (
              <EventCard key={event.id} event={event} />
            ))
          ) : (
            <p>No upcoming events available.</p>
          )}
        </div>
      </section>
    </div>
  );
}

export default Home;
