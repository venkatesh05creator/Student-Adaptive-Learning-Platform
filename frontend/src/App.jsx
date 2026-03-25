import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext } from './context/AuthContext';
import { useContext } from 'react';

// Layout
import CosmicBackground from './components/layout/CosmicBackground';
import PageWrapper from './components/layout/PageWrapper';
import ChatWidget from './components/chatbot/ChatWidget';

// Pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Quiz from './pages/Quiz';
import Learn from './pages/Learn';
import StudyPlan from './pages/StudyPlan';
import Roadmap from './pages/Roadmap';
import Profile from './pages/Profile';

import Onboarding from './pages/Onboarding';

const ProtectedRoute = ({ children }) => {
  const { token, loading, user } = useContext(AuthContext);
  if (loading) return <div className="h-screen w-screen flex items-center justify-center">Loading...</div>;
  if (!token) return <Navigate to="/login" replace />;
  
  // If user is logged in but has no goal (subject), force onboarding
  // Note: We check if they are NOT on the onboarding page already
  if (!user?.goal || user.goal === 'custom' || user.goal === 'placement') {
    if (window.location.pathname !== '/onboarding') {
      return <Navigate to="/onboarding" replace />;
    }
  }

  return children;
};

function App() {
  return (
    <Router>
      <CosmicBackground>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/onboarding" element={
            <ProtectedRoute>
              <Onboarding />
            </ProtectedRoute>
          } />
          
          <Route path="/" element={
            <ProtectedRoute>
              <Navigate to="/roadmap" replace />
            </ProtectedRoute>
          } />

          <Route path="/dashboard" element={
            <ProtectedRoute>
              <PageWrapper>
                <Dashboard />
                <ChatWidget />
              </PageWrapper>
            </ProtectedRoute>
          } />

          <Route path="/quiz" element={
            <ProtectedRoute>
              <PageWrapper>
                <Quiz />
                <ChatWidget />
              </PageWrapper>
            </ProtectedRoute>
          } />

          <Route path="/learn" element={
            <ProtectedRoute>
              <PageWrapper>
                <Learn />
                <ChatWidget />
              </PageWrapper>
            </ProtectedRoute>
          } />

          <Route path="/plan" element={
            <ProtectedRoute>
              <PageWrapper>
                <StudyPlan />
                <ChatWidget />
              </PageWrapper>
            </ProtectedRoute>
          } />

          <Route path="/roadmap" element={
            <ProtectedRoute>
              <PageWrapper>
                <Roadmap />
                <ChatWidget />
              </PageWrapper>
            </ProtectedRoute>
          } />

          <Route path="/profile" element={
            <ProtectedRoute>
              <PageWrapper>
                <Profile />
                <ChatWidget />
              </PageWrapper>
            </ProtectedRoute>
          } />
          
        </Routes>
      </CosmicBackground>
    </Router>
  );
}

export default App;
