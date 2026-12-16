import { createContext, useContext, useEffect, useState } from "react";

const AppContext = createContext();

const initialEvents = [
  {
    id: "1",
    title: "Annual Hackathon 2026",
    category: "Technology",
    date: "2026-12-22",
    time: "10:00",
    location: "Main Auditorium",
    description: "A creative coding competition for students.",
    seats: 100,
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d"
  },
  {
    id: "2",
    title: "Campus Cultural Fest",
    category: "Cultural",
    date: "2026-12-26",
    time: "15:00",
    location: "College Ground",
    description: "Celebrate music, art and campus culture.",
    seats: 200,
    image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30"
  },
  {
    id: "3",
    title: "UI/UX Design Workshop",
    category: "Workshop",
    date: "2026-12-28",
    time: "11:00",
    location: "Computer Lab",
    description: "Learn the fundamentals of modern UI/UX design.",
    seats: 50,
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
  }
];

export const AppProvider = ({ children }) => {
  const [events, setEvents] = useState(() => {
    return JSON.parse(localStorage.getItem("events")) || initialEvents;
  });

  const [registrations, setRegistrations] = useState(() => {
    return JSON.parse(localStorage.getItem("registrations")) || [];
  });

  const [user, setUser] = useState(() => {
    return JSON.parse(localStorage.getItem("user")) || {
      name: "Alex Morgan",
      email: "alex@college.edu",
      role: "student"
    };
  });

  useEffect(() => {
    localStorage.setItem("events", JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    localStorage.setItem("registrations", JSON.stringify(registrations));
  }, [registrations]);

  useEffect(() => {
    localStorage.setItem("user", JSON.stringify(user));
  }, [user]);

  const addEvent = (event) => {
    setEvents(prev => [...prev, { ...event, id: crypto.randomUUID() }]);
  };

  const updateEvent = (id, updatedEvent) => {
    setEvents(prev =>
      prev.map(event =>
        event.id === id ? { ...event, ...updatedEvent } : event
      )
    );
  };

  const deleteEvent = (id) => {
    setEvents(prev => prev.filter(event => event.id !== id));
    setRegistrations(prev => prev.filter(reg => reg.eventId !== id));
  };

  const registerEvent = (eventId, details = {}) => {
    const event = events.find(item => item.id === eventId);

    if (!event) return false;

    const alreadyRegistered = registrations.some(
      reg => reg.eventId === eventId &&
        reg.email === details.email
    );

    if (alreadyRegistered) return false;

    const currentCount = registrations.filter(
      reg => reg.eventId === eventId
    ).length;

    if (currentCount >= Number(event.seats)) return false;

    setRegistrations(prev => [
      ...prev,
      {
        id: crypto.randomUUID(),
        eventId,
        name: details.name,
        email: details.email,
        date: new Date().toISOString(),
        status: "Confirmed"
      }
    ]);

    return true;
  };

  const cancelRegistration = (id) => {
    setRegistrations(prev => prev.filter(reg => reg.id !== id));
  };

  return (
    <AppContext.Provider value={{
      events,
      registrations,
      user,
      setUser,
      addEvent,
      updateEvent,
      deleteEvent,
      registerEvent,
      cancelRegistration
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);