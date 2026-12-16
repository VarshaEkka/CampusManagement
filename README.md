# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

# CAMPUS EVENT MANAGEMENT SYSTEM
## Project Report

**Project Name:** Campusly – Campus Event Management System

**Technology Stack:** React.js, JavaScript ES6, CSS3, React Router

**Storage:** Browser LocalStorage

**Deployment:** GitHub and Vercel

---

## 1. Introduction

Campusly is a web-based Campus Event Management System developed to simplify the process of discovering, managing and registering for college events.

The application provides students with an interface to explore upcoming events, view event details, register for events and track their registrations.

Administrators can manage campus events through an admin dashboard, where they can create, update and delete events.

## 2. Objectives

- Develop a responsive campus event management platform.
- Allow students to browse and search for upcoming events.
- Provide an easy event registration process.
- Allow students to track their registrations.
- Enable administrators to manage events.
- Improve application performance using React Lazy Loading.
- Store application data using LocalStorage.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| JavaScript ES6 | Application logic |
| CSS3 | Styling and responsive design |
| React Router | Page navigation |
| React Hooks | State and lifecycle management |
| Lucide React | Icons |
| LocalStorage | Data persistence |
| GitHub | Source code management |
| Vercel | Application deployment |

## 4. Modules Implemented

### 4.1 Home Page

Provides an introduction to Campusly and highlights campus events.

### 4.2 Student Dashboard

Displays event statistics and provides quick access to event-related features.

### 4.3 All Events

Displays available events with search and category filtering functionality.

### 4.4 Event Details

Displays detailed information about individual events, including date, time, location and description.

### 4.5 Student Registration

Allows students to register for selected campus events.

### 4.6 My Registrations

Allows students to view and manage their registered events.

### 4.7 Admin Dashboard

Displays event statistics and registration information.

### 4.8 Manage Events

Allows administrators to add, edit and delete campus events.

## 5. React Lazy Loading Implementation

React Lazy Loading is implemented using `React.lazy()` and `Suspense`.

Instead of loading all page components immediately, React loads them dynamically when they are required.

**Example:**

```jsx
import React, { lazy, Suspense } from "react";

const Home = lazy(() => import("./pages/Home/Home"));

const AllEvents = lazy(
  () => import("./pages/AllEvents/AllEvents")
);

function App() {
  return (
    <Suspense fallback={<div>Loading page...</div>}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<AllEvents />} />
      </Routes>
    </Suspense>
  );
}
```

**Benefits of Lazy Loading:**

- Reduces the initial JavaScript bundle loading requirements.
- Loads page components only when needed.
- Improves initial application loading performance.
- Makes the application more efficient as the number of pages increases.

## 6. Data Storage

LocalStorage is used to store event and registration information in the browser.

This allows application data to remain available after refreshing the page in the same browser.

## 7. Responsive Design

The application uses responsive CSS layouts and media queries to support desktop, tablet and mobile devices.

## 8. Deployment

The project source code is maintained on GitHub.

The application is deployed using Vercel, which provides a publicly accessible web application URL.

## 9. Conclusion

Campusly provides a simple and user-friendly platform for managing college events.

The project demonstrates practical implementation of React components, React Hooks, React Router, Lazy Loading, LocalStorage, CRUD operations and responsive web design.

It can be further enhanced by integrating a backend database, secure authentication and real-time event notifications.

## 10. Project Links

**GitHub Repository:** https://github.com/VarshaEkka/CampusManagement/

**Live Application:** https://campus-management-zeta.vercel.app/

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.
