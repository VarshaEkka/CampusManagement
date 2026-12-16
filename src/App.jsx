
import React, { lazy, Suspense } from "react";
import { Routes, Route } from "react-router-dom";

import { AppProvider } from "./context/AppContext";
import Navbar from "./components/Navbar/Navbar";
import Sidebar from "./components/Sidebar/Sidebar";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import Footer from "./components/Footer/Footer";

const Home = lazy(() => import("./pages/Home/Home"));
const StudentDashboard = lazy(() => import("./pages/StudentDashboard/StudentDashboard"));
const AllEvents = lazy(() => import("./pages/AllEvents/AllEvents"));
const EventDetails = lazy(() => import("./pages/EventDetails/EventDetails"));
const StudentRegistration = lazy(() => import("./pages/StudentRegistration/StudentRegistration"));
const MyRegistrations = lazy(() => import("./pages/MyRegistrations/MyRegistrations"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard/AdminDashboard"));
const ManageEvents = lazy(() => import("./pages/ManageEvents/ManageEvents"));

function NotFound() {
  return (
    <div className="empty-state">
      <h2>404 - Page Not Found</h2>
      <p>The page you are looking for does not exist.</p>
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <div className="app">
        <Navbar />

        <div className="app-layout">
          <Sidebar />

          <main className="main-content">
            <Suspense fallback={<div className="loading">Loading page...</div>}>
              <Routes>
                <Route path="/" element={<Home />} />

                <Route path="/dashboard" element={<StudentDashboard />} />
                <Route path="/events" element={<AllEvents />} />
                <Route path="/events/:id" element={<EventDetails />} />

                <Route
                  path="/register/:id"
                  element={
                    <ProtectedRoute role="student">
                      <StudentRegistration />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/my-registrations"
                  element={
                    <ProtectedRoute role="student">
                      <MyRegistrations />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/admin"
                  element={
                    <ProtectedRoute role="admin">
                      <AdminDashboard />
                    </ProtectedRoute>
                  }
                />

                <Route
                  path="/admin/events"
                  element={
                    <ProtectedRoute role="admin">
                      <ManageEvents />
                    </ProtectedRoute>
                  }
                />

                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </main>
        </div>
        <Footer />
      </div>
    </AppProvider>
  );
}

export default App;
