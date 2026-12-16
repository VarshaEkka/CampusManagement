
import { useState } from "react";
import { Plus, Pencil, Trash2, X, CalendarDays } from "lucide-react";
import { useApp } from "../../context/AppContext";
import "./ManageEvents.css";

const emptyForm = {
  title: "",
  category: "Technology",
  date: "",
  time: "",
  location: "",
  description: "",
  seats: 50,
  image: ""
};

function ManageEvents() {
  const { events, registrations, addEvent, updateEvent, deleteEvent } = useApp();

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);

  const openAddForm = () => {
    setEditingId(null);
    setForm(emptyForm);
    setShowForm(true);
  };

  const openEditForm = (event) => {
    setEditingId(event.id);
    setForm({ ...event });
    setShowForm(true);
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm(prev => ({
      ...prev,
      [name]: name === "seats" ? Number(value) : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingId) {
      updateEvent(editingId, form);
    } else {
      addEvent(form);
    }

    setShowForm(false);
    setEditingId(null);
    setForm(emptyForm);
  };

  const handleDelete = (id) => {
    if (window.confirm(
      "Are you sure you want to delete this event and its registrations?"
    )) {
      deleteEvent(id);
    }
  };

  return (
    <div className="manage-events-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Manage Events</h1>
          <p className="page-description">
            Create and manage all campus events.
          </p>
        </div>

        <button className="primary-btn" onClick={openAddForm}>
          <Plus size={18} /> Add New Event
        </button>
      </div>

      <div className="manage-event-list">
        {events.length === 0 ? (
          <div className="empty-state">
            <CalendarDays size={35} />
            <h3>No events available</h3>
            <p>Create your first campus event.</p>
          </div>
        ) : (
          events.map(event => (
            <div className="manage-event-card" key={event.id}>
              <img
                src={event.image || "https://placehold.co/200x150"}
                alt={event.title}
              />

              <div className="manage-event-info">
                <span>{event.category}</span>
                <h3>{event.title}</h3>
                <p>{event.date} · {event.location}</p>
                <small>
                  {registrations.filter(
                    reg => reg.eventId === event.id
                  ).length} registrations
                </small>
              </div>

              <div className="manage-actions">
                <button
                  className="edit-btn"
                  onClick={() => openEditForm(event)}
                  aria-label="Edit event"
                >
                  <Pencil size={17} />
                </button>

                <button
                  className="delete-btn"
                  onClick={() => handleDelete(event.id)}
                  aria-label="Delete event"
                >
                  <Trash2 size={17} />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {showForm && (
        <div className="modal-overlay">
          <div className="event-modal">
            <div className="modal-header">
              <div>
                <h2>{editingId ? "Edit Event" : "Create New Event"}</h2>
                <p>Enter the event information below.</p>
              </div>

              <button
                className="modal-close"
                onClick={() => setShowForm(false)}
                aria-label="Close form"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="event-form">
              <label>Event Title</label>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="Enter event title"
                required
              />

              <label>Category</label>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
              >
                <option>Technology</option>
                <option>Cultural</option>
                <option>Workshop</option>
                <option>Sports</option>
                <option>Education</option>
                <option>Other</option>
              </select>

              <div className="form-row">
                <div>
                  <label>Date</label>
                  <input
                    type="date"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    min={new Date().toISOString().split("T")[0]}
                    required
                  />
                </div>

                <div>
                  <label>Time</label>
                  <input
                    type="time"
                    name="time"
                    value={form.time}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <label>Location</label>
              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="Event location"
                required
              />

              <label>Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="Describe your event"
                rows="3"
                required
              />

              <label>Maximum Seats</label>
              <input
                type="number"
                name="seats"
                value={form.seats}
                onChange={handleChange}
                min="1"
                required
              />

              <label>Event Image URL</label>
              <input
                type="url"
                name="image"
                value={form.image}
                onChange={handleChange}
                placeholder="https://example.com/image.jpg"
              />

              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-btn"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button type="submit" className="primary-btn">
                  {editingId ? "Save Changes" : "Create Event"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default ManageEvents;
