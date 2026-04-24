import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

// Layouts
import AuthLayout from '../layouts/AuthLayout';
import MainLayout from '../layouts/MainLayout';

// Auth Pages
import Login from '../pages/auth/Login';
import Register from '../pages/auth/Register';
import ForgotPassword from '../pages/auth/ForgotPassword';

// Main Pages
import Dashboard from '../pages/dashboard/Dashboard';
import Analytics from '../pages/dashboard/Analytics';
import Profile from '../pages/profile/Profile';
import Settings from '../pages/profile/Settings';

// Diet Pages
import DietPlan from '../pages/diet/DietPlan';
import CalorieTracker from '../pages/diet/CalorieTracker';

// Workout Pages
import WorkoutPlan from '../pages/workout/WorkoutPlan';
import ExerciseDetails from '../pages/workout/ExerciseDetails';

// Other Pages
import NotFound from '../pages/NotFound';

// Components
import ProtectedRoute from '../components/common/ProtectedRoute';

const AppRoutes = () => {
  const { token } = useSelector((state) => state.auth);

  return (
    <Routes>
      {/* Redirect root to dashboard if authenticated, otherwise to login */}
      <Route
        path="/"
        element={
          token ? <Navigate to="/dashboard" replace /> : <Navigate to="/login" replace />
        }
      />

      {/* Auth Routes */}
      <Route path="/auth" element={<AuthLayout />}>
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="forgot-password" element={<ForgotPassword />} />
      </Route>

      {/* Legacy auth routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected Routes */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <MainLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="profile" element={<Profile />} />
        <Route path="settings" element={<Settings />} />
        <Route path="diet" element={<DietPlan />} />
        <Route path="diet/tracker" element={<CalorieTracker />} />
        <Route path="workout" element={<WorkoutPlan />} />
        <Route path="workout/exercise/:id" element={<ExerciseDetails />} />
      </Route>

      {/* 404 Route */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;