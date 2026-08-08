import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { GameProvider, useGame } from './context/GameContext';
import { Navbar } from './components/common/Navbar';
import { Footer } from './components/common/Footer';
import { CRTOverlay } from './components/common/CRTOverlay';
import { ToastContainer } from './components/common/ToastContainer';

import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { Signup } from './pages/Signup';
import { Dashboard } from './pages/Dashboard';
import { QuestMap } from './pages/QuestMap';
import { QuestDetail } from './pages/QuestDetail';
import { Arena } from './pages/Arena';
import { Leaderboard } from './pages/Leaderboard';
import { Profile } from './pages/Profile';
import { NotFound } from './pages/NotFound';

import './styles/global.css';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useGame();
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  return children;
};

const PublicOnlyRoute = ({ children }) => {
  const { isAuthenticated } = useGame();
  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }
  return children;
};

export function AppContent() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="arcade-loading-screen retro-grid-bg">
        <div className="loading-card">
          <h1 className="loading-logo font-pixel">🗡️ CODEQUEST REFORGED</h1>
          <p className="loading-sub font-code text-green">INITIALIZING JAVA WORLD...</p>
          <div className="loading-bar-track">
            <div className="loading-bar-fill"></div>
          </div>
          <p className="loading-msg font-code text-muted">LOADING PLAYER DATA...</p>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="app-container">
        <CRTOverlay />
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<PublicOnlyRoute><Login /></PublicOnlyRoute>} />
            <Route path="/signup" element={<PublicOnlyRoute><Signup /></PublicOnlyRoute>} />
            
            {/* Protected Routes */}
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/quests" element={<ProtectedRoute><QuestMap /></ProtectedRoute>} />
            <Route path="/quest/:id" element={<ProtectedRoute><QuestDetail /></ProtectedRoute>} />
            <Route path="/arena/:id" element={<ProtectedRoute><Arena /></ProtectedRoute>} />
            <Route path="/leaderboard" element={<ProtectedRoute><Leaderboard /></ProtectedRoute>} />
            <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <ToastContainer />
      </div>
    </Router>
  );
}

export function App() {
  return (
    <GameProvider>
      <AppContent />
    </GameProvider>
  );
}

export default App;
