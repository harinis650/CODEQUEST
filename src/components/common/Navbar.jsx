import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useGame } from '../../context/GameContext';
import { HUD } from '../ui/HUD';
import { SoundToggle } from './SoundToggle';
import { Menu, X, Terminal, Shield, Trophy, User, Map, Home } from 'lucide-react';
import './Navbar.css';

export const Navbar = () => {
  const { user } = useGame();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { name: 'HOME', path: '/', icon: <Home size={16} /> },
    { name: 'DASHBOARD', path: '/dashboard', icon: <Shield size={16} /> },
    { name: 'QUEST MAP', path: '/quests', icon: <Map size={16} /> },
    { name: 'CODE ARENA', path: '/arena/8', icon: <Terminal size={16} /> },
    { name: 'LEADERBOARD', path: '/leaderboard', icon: <Trophy size={16} /> },
    { name: 'PROFILE', path: '/profile', icon: <User size={16} /> },
  ];

  return (
    <nav className="pixel-navbar">
      <div className="container nav-inner">
        {/* LOGO */}
        <Link to="/" className="nav-logo">
          <span className="logo-icon">🗡️</span>
          <span className="logo-text">CODEQUEST REFORGED</span>
        </Link>

        {/* DESKTOP NAV LINKS */}
        <div className="nav-links desktop-links">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path || (link.path !== '/' && location.pathname.startsWith(link.path.split('/')[1] ? `/${link.path.split('/')[1]}` : ''));
            return (
              <Link
                key={link.name}
                to={link.path}
                className={`nav-link ${isActive ? 'active' : ''}`}
              >
                {link.icon}
                <span>{link.name}</span>
              </Link>
            );
          })}
        </div>

        {/* HUD & CONTROLS */}
        <div className="nav-right desktop-hud">
          <SoundToggle />
          <HUD />
        </div>

        {/* MOBILE MENU TOGGLE */}
        <div className="mobile-actions">
          <SoundToggle />
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Navigation"
          >
            {mobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* MOBILE DROPDOWN */}
      {mobileOpen && (
        <div className="mobile-nav-dropdown">
          <div className="mobile-hud-wrapper">
            <HUD />
          </div>
          <div className="mobile-links">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="mobile-nav-link"
                onClick={() => setMobileOpen(false)}
              >
                {link.icon}
                <span>{link.name}</span>
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};
