import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  Link,
} from 'react-router-dom';

import { Toaster } from 'react-hot-toast';
import { Cloud, ArrowLeft } from 'lucide-react';

import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

import DashboardLayout from './layouts/DashboardLayout';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Incidents from './pages/Incidents';
import IncidentForm from './pages/IncidentForm';
import IncidentDetails from './pages/IncidentDetails';

import './App.css';

// Page not found
function NotFound() {
  return (
    <div className="not-found-page">

      <div className="not-found-icon">
        <Cloud size={48} />
      </div>

      <h1>404</h1>

      <h2>Page Not Found</h2>

      <p>
        The page you are looking for does not exist
        or may have been moved.
      </p>

      <Link
        to="/dashboard"
        className="primary-button"
      >
        <ArrowLeft size={18} />
        Back to Dashboard
      </Link>

    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>

      <AuthProvider>

        {/* Global notifications */}
        <Toaster
          position="top-right"
          reverseOrder={false}
          toastOptions={{
            duration: 4000,
            style: {
              background: '#ffffff',
              color: '#1e293b',
              borderRadius: '12px',
              padding: '14px 18px',
              fontSize: '14px',
              boxShadow: '0 8px 30px rgba(0,0,0,0.12)',
            },
            success: {
              iconTheme: {
                primary: '#16a34a',
                secondary: '#ffffff',
              },
            },
            error: {
              iconTheme: {
                primary: '#dc2626',
                secondary: '#ffffff',
              },
            },
          }}
        />

        <Routes>

          {/* Default route */}
          <Route
            path="/"
            element={<Navigate to="/dashboard" replace />}
          />

          {/* Public authentication routes */}
          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/register"
            element={<Register />}
          />

          {/* Protected application routes */}
          <Route element={<ProtectedRoute />}>

            <Route element={<DashboardLayout />}>

              <Route
                path="/dashboard"
                element={<Dashboard />}
              />

              <Route
                path="/incidents"
                element={<Incidents />}
              />

              <Route
                path="/incidents/new"
                element={<IncidentForm key="create" />}
              />

              <Route
                path="/incidents/:id"
                element={<IncidentDetails />}
              />

              <Route
                path="/incidents/:id/edit"
                element={<IncidentForm key="edit" />}
              />

            </Route>

          </Route>

          {/* Unknown routes */}
          <Route
            path="*"
            element={<NotFound />}
          />

        </Routes>

      </AuthProvider>

    </BrowserRouter>
  );
}