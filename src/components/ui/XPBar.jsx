import React from 'react';
import { calculateXPProgress } from '../../utils/xpCalculator';
import './XPBar.css';

export const XPBar = ({ totalXP, showDetails = true, className = '' }) => {
  const { percentage, xpInCurrentLevel, xpRequiredForNextLevel, currentLevel, nextLevelXP } = calculateXPProgress(totalXP);

  return (
    <div className={`xp-bar-container ${className}`}>
      {showDetails && (
        <div className="xp-bar-labels">
          <span className="xp-level-badge">LV {currentLevel < 10 ? `0${currentLevel}` : currentLevel}</span>
          <span className="xp-text">{totalXP} / {nextLevelXP} XP</span>
        </div>
      )}
      <div className="xp-bar-track">
        <div
          className="xp-bar-fill"
          style={{ width: `${percentage}%` }}
        >
          <div className="xp-bar-shine"></div>
        </div>
      </div>
    </div>
  );
};
