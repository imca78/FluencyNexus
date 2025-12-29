/**
 * @fileoverview Main application component with routing configuration.
 */

import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';

// Page imports
import { WelcomePage } from './pages/Welcome';
import { DashboardPage } from './pages/Dashboard';
import { PreClassPage } from './pages/PreClass';
import { ImportPage } from './pages/Import';
import { TutorsPage } from './pages/Tutors';
import { ProfilePage } from './pages/Profile';
import { SmartReviewPage } from './pages/SmartReview';
import { ContentReaderPage } from './pages/ContentReader';

/**
 * Props for ProtectedRoute component.
 */
interface ProtectedRouteProps {
  children: React.ReactNode;
}

/**
 * Protected route wrapper that redirects unauthenticated users.
 * 
 * @param {ProtectedRouteProps} props - Component props.
 * @returns {JSX.Element} Protected content or redirect.
 */
const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-background-light dark:bg-background-dark">
        <div className="flex flex-col items-center gap-4">
          <div className="size-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-500 dark:text-gray-400">Cargando...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

/**
 * Public route wrapper that redirects authenticated users to dashboard.
 * 
 * @param {ProtectedRouteProps} props - Component props.
 * @returns {JSX.Element} Public content or redirect.
 */
const PublicRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-background-light dark:bg-background-dark">
        <div className="size-12 border-4 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};

/**
 * Application routes configuration component.
 * 
 * @returns {JSX.Element} Routes component.
 */
const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* Public routes */}
      <Route
        path="/"
        element={
          <PublicRoute>
            <WelcomePage />
          </PublicRoute>
        }
      />

      {/* Protected routes */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/pre-class"
        element={
          <ProtectedRoute>
            <PreClassPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/import"
        element={
          <ProtectedRoute>
            <ImportPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/tutors"
        element={
          <ProtectedRoute>
            <TutorsPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <ProfilePage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/smart-review"
        element={
          <ProtectedRoute>
            <SmartReviewPage />
          </ProtectedRoute>
        }
      />
      <Route
        path="/content-reader"
        element={
          <ProtectedRoute>
            <ContentReaderPage />
          </ProtectedRoute>
        }
      />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

/**
 * Main application component.
 * Wraps the app with providers and router.
 * 
 * @returns {JSX.Element} Application root element.
 */
const App: React.FC = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <div className="dark">
          <AppRoutes />
        </div>
      </AuthProvider>
    </BrowserRouter>
  );
};

export default App;
