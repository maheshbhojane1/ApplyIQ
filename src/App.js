import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import { Toaster } from "react-hot-toast";

// Pages
import Landing from "./pages/Landing";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Board from "./pages/Board";
import FindJobs from "./pages/FindJobs";
import Analytics from "./pages/Analytics";
import ResumeManager from "./pages/ResumeManager";
import Settings from "./pages/Settings";

// Protected Route
function ProtectedRoute({ children }) {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
}

// Public Route (redirect if logged in)
function PublicRoute({ children }) {
  const { user } = useAuth();
  return !user ? children : <Navigate to="/dashboard" />;
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/" element={<Landing />} />
      <Route path="/login" element={
        <PublicRoute><Login /></PublicRoute>
      } />

      {/* Protected */}
      <Route path="/dashboard" element={
        <ProtectedRoute><Dashboard /></ProtectedRoute>
      } />
      <Route path="/board" element={
        <ProtectedRoute><Board /></ProtectedRoute>
      } />
      <Route path="/find-jobs" element={
        <ProtectedRoute><FindJobs /></ProtectedRoute>
      } />
      <Route path="/analytics" element={
        <ProtectedRoute><Analytics /></ProtectedRoute>
      } />
      <Route path="/resume-manager" element={
        <ProtectedRoute><ResumeManager /></ProtectedRoute>
      } />
      <Route path="/settings" element={
        <ProtectedRoute><Settings /></ProtectedRoute>
      } />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#16161f",
              color: "#f0f0f8",
              border: "1px solid #2a2a3a",
            },
          }}
        />
      </BrowserRouter>
    </AuthProvider>
  );
}

// export default App


// import React from 'react'

// function App() {
//   return (
//     <div>App</div>
//   )
// }

// export default App