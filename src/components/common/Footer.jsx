import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

export const Footer = () => {
  return (
    <footer className="pixel-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="logo-icon">🗡️</span> CODEQUEST REFORGED
          </div>
          <p className="footer-tagline">LEARN JAVA. PLAY. LEVEL UP.</p>
        </div>

        <div className="footer-links">
          <Link to="/">HOME</Link>
          <Link to="/quests">QUEST MAP</Link>
          <Link to="/leaderboard">LEADERBOARD</Link>
          <Link to="/profile">PROFILE</Link>
        </div>

        <div className="footer-copyright">
          <p>© 2026 CodeQuest. All rights reserved.</p>
          <p className="footer-sys">[ SYSTEM STATUS: ONLINE ]</p>
        </div>
      </div>
    </footer>
  );
};
