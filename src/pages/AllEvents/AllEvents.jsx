
import { useMemo, useState } from "react";
import { useApp } from "../../context/AppContext";
import EventCard from "../../components/EventCard/EventCard";
import SearchBar from "../../components/SearchBar/SearchBar";
import "./AllEvents.css";

function AllEvents() {
  const { events } = useApp();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    ...new Set(events.map(event => event.category))
  ];

  const filteredEvents = useMemo(() => {
    return events.filter(event => {
      const matchesSearch =
        event.title.toLowerCase().includes(search.toLowerCase()) ||
        event.location.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || event.category === category;

      const isUpcoming =
        new Date(event.date + "T23:59:59") >= new Date();

      return matchesSearch && matchesCategory && isUpcoming;
    });
  }, [events, search, category]);

  return (
    <div className="all-events-page">
      <div className="page-header">
        <div>
          <h1 className="page-title">Explore Events</h1>
          <p className="page-description">
            Find and register for exciting campus activities.
          </p>
        </div>
      </div>

      <div className="events-toolbar">
        <SearchBar value={search} onChange={setSearch} />

        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
          className="category-select"
        >
          {categories.map(item => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
      </div>

      <div className="events-result-info">
        Showing {filteredEvents.length} events
      </div>

      {filteredEvents.length ? (
        <div className="event-grid">
          {filteredEvents.map(event => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <h3>No events found</h3>
          <p>Try changing your search or category filter.</p>
        </div>
      )}
    </div>
  );
}

export default AllEvents;
