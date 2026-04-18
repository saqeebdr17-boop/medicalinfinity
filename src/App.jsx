import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { UserProvider } from './contexts/UserContext';
import { ProfileProvider } from './contexts/ProfileContext';
import Login from './components/Login';
import AdminDashboard from './components/AdminDashboard';
import DoctorDashboard from './components/DoctorDashboard';
import StaffDashboard from './components/StaffDashboard';
import PatientDashboard from './components/PatientDashboard';
import Profile from './components/Profile';
import PatientList from './components/PatientList';
import InsightsDashboard from './components/InsightsDashboard';
import PatientReport from './components/PatientReport';

function ProtectedRoute({ children }) {
  const user = sessionStorage.getItem('user');
  return user ? children : <Navigate to="/" replace />;
}

export default function App() {
  return (
    <ThemeProvider>
      <UserProvider>
        <ProfileProvider>
          <Router>
            <a
              href="#main-content"
              className="absolute -top-20 left-4 z-50 rounded-lg bg-white px-3 py-2 text-sm font-medium text-slate-900 opacity-0 transition-all duration-200 focus:top-4 focus:opacity-100 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            >
              Skip to main content
            </a>
            <div className="App page-shell" id="app-root">
              <main id="main-content" role="main" tabIndex={-1} className="app-page-content" aria-label="Application main content">
                <Routes>
                  <Route path="/" element={<Login />} />
                  <Route
                    path="/admin-dashboard"
                    element={
                      <ProtectedRoute>
                        <AdminDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/doctor-dashboard"
                    element={
                      <ProtectedRoute>
                        <DoctorDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/staff-dashboard"
                    element={
                      <ProtectedRoute>
                        <StaffDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/patient-dashboard"
                    element={
                      <ProtectedRoute>
                        <PatientDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/insights"
                    element={
                      <ProtectedRoute>
                        <InsightsDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/patient-report"
                    element={
                      <ProtectedRoute>
                        <PatientReport />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/profile"
                    element={
                      <ProtectedRoute>
                        <Profile />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/patient-list"
                    element={
                      <ProtectedRoute>
                        <PatientList />
                      </ProtectedRoute>
                    }
                  />
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </main>
            </div>
          </Router>
        </ProfileProvider>
      </UserProvider>
    </ThemeProvider>
  );
}
