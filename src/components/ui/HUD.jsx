import React from 'react';
import { Link } from 'react-router-dom';
import { useGame } from '../../context/GameContext';
import './HUD.css';

export const HUD = () => {
  const { user, isAuthenticated } = useGame();

  if (!isAuthenticated || !user) {
    return (
      <Link to="/login" className="hud-login-btn font-pixel">
        [ LOGIN / SIGNUP ]
      </Link>
    );
  }

  const formattedLevel = user.level < 10 ? `0${user.level}` : user.level;

  return (
    <div className="game-hud">
      <div className="hud-item hud-level">
        <span className="hud-label">LV</span>
        <span className="hud-val">{formattedLevel}</span>
      </div>

      <div className="hud-item hud-xp">
        <span className="hud-icon">⚡</span>
        <span className="hud-val">{user.xp} XP</span>
      </div>

      <div className="hud-item hud-coins">
        <span className="hud-icon">🪙</span>
        <span className="hud-val">{user.coins}</span>
      </div>

      <div className="hud-item hud-streak">
        <span className="hud-icon">🔥</span>
        <span className="hud-val">{user.streak} DAYS</span>
      </div>

      <div className="hud-user">
        <span className="hud-avatar">{user.avatar || '⚔️'}</span>
        <span className="hud-name">{user.username}</span>
      </div>
    </div>
  );
};
