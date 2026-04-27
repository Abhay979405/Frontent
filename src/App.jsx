import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import LandingPage from './components/LandingPage';
import Login from './components/login';
import Dashboard from './components/Dashboard';
import ExamSchedule from './components/ExamSchedule';
import MyExams from './components/MyExams';
import CreateExam from './components/CreateExam';
import Navigation from './components/Navigation';
import BackendTest from './components/BackendTest';
import { authAPI } from './services/api';
import FacultyDashboard from './components/FacultyDashboard';
import FacultyExams from './components/FacultyExams';
import ExamStudents from './components/ExamStudents';

// Fixed Protected Route Component
const ProtectedRoute = ({ children, user, allowedRoles }) => {
  if (!user) {
    return <Navigate to="/login" replace />; // Changed to /login
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }
  
  return children;
};

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const token = localStorage.getItem('token');
      const savedUser = localStorage.getItem('user');
      
      if (token && savedUser) {
        // Use saved user data immediately for better UX
        setUser(JSON.parse(savedUser));
        
        // Then verify with server
        const response = await authAPI.getProfile();
        setUser(response.data.user);
        localStorage.setItem('user', JSON.stringify(response.data.user));
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      handleLogout();
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
  };

  if (loading) {
    return (
      <div style={{ 
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        fontSize: '18px',
        color: '#666'
      }}>
        <div>Loading Exam Portal...</div>
      </div>
    );
  }

  return (
    <div className="App" style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      {/* Only show navigation on protected pages, not landing/login */}
      {user && window.location.pathname !== '/' && <Navigation user={user} onLogout={handleLogout} />}
      
      <Routes>
        {/* Public Routes */}
        {/* Landing Page - Always accessible */}
        <Route path="/" element={<LandingPage />} />
        
        {/* Login Page - Redirect to dashboard if already logged in */}
        <Route 
          path="/login" 
          element={
            user ? <Navigate to="/dashboard" replace /> : <Login onLogin={handleLogin} />
          } 
        />
        
        {/* Optional: Backend Test Route (can remove in production) */}
        <Route path="/test" element={<BackendTest />} />
        
        {/* Protected Routes */}
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute user={user}>
              <Dashboard user={user} />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/faculty/exams/:examId/students" 
          element={
            <ProtectedRoute user={user} allowedRoles={['admin', 'faculty']}>
              <ExamStudents user={user} />
            </ProtectedRoute>
          } 
        />
        
        <Route 
          path="/exams" 
          element={
            <ProtectedRoute user={user}>
              <ExamSchedule user={user} />
            </ProtectedRoute>
          } 
        />
        
        {/* Student-only routes */}
        <Route 
          path="/my-exams" 
          element={
            <ProtectedRoute user={user} allowedRoles={['student']}>
              <MyExams user={user} />
            </ProtectedRoute>
          } 
        />
        
        {/* Admin/Faculty-only routes */}
        <Route 
          path="/create-exam" 
          element={
            <ProtectedRoute user={user} allowedRoles={['admin', 'faculty']}>
              <CreateExam user={user} />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/faculty/dashboard" 
          element={
            <ProtectedRoute user={user} allowedRoles={['admin', 'faculty']}>
              <FacultyDashboard user={user} />
            </ProtectedRoute>
          } 
        />

        <Route 
          path="/faculty/exams" 
          element={
            <ProtectedRoute user={user} allowedRoles={['admin', 'faculty']}>
              <FacultyExams user={user} />
            </ProtectedRoute>
          } 
        />
        
        {/* Catch all route */}
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </div>
  );
}

export default App;