
import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useApp } from "../../context/AppContext";
import { CalendarDays, MapPin } from "lucide-react";
import "./StudentRegistration.css";

function StudentRegistration() {
  const { id } = useParams();
  const navigate = useNavigate();

  const { events, user, registrations, registerEvent } = useApp();

  const event = events.find(item => item.id === id);

  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [message, setMessage] = useState("");

  if (!event) {
    return <h2>Event not found</h2>;
  }

  const alreadyRegistered = registrations.some(
    reg => reg.eventId === id && reg.email === user.email
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim()) {
      setMessage("Please fill in all required fields.");
      return;
    }

    const success = registerEvent(id, { name, email });

    if (success) {
      navigate("/my-registrations");
    } else {
      setMessage("Registration failed. You may already be registered or the event is full.");
    }
  };

  return (
    <div className="registration-page">
      <div className="registration-container">
        <div className="registration-heading">
          <h1 className="page-title">Event Registration</h1>
          <p className="page-description">
            Complete your details to reserve your place.
          </p>
        </div>

        <div className="registration-event">
          <img src={event.image} alt={event.title} />
          <div>
            <span>{event.category}</span>
            <h3>{event.title}</h3>
            <p><CalendarDays size={15} /> {event.date}</p>
            <p><MapPin size={15} /> {event.location}</p>
          </div>
        </div>

        {alreadyRegistered ? (
          <div className="registration-message">
            You are already registered for this event.
          </div>
        ) : (
          <form className="registration-form" onSubmit={handleSubmit}>
            <h3>Your Information</h3>

            <label>Full Name</label>
            <input
              type="text"
              value={name}
              onChange={e => setName(e.target.value)}
              required
            />

            <label>Email Address</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />

            {message && <p className="form-error">{message}</p>}

            <button type="submit" className="primary-btn">
              Confirm Registration
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export default StudentRegistration;
