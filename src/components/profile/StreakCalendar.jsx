import React from 'react';
import './StreakCalendar.css';

export const StreakCalendar = ({ currentStreak = 7 }) => {
  const days = [
    { day: 'MON', status: 'completed' },
    { day: 'TUE', status: 'completed' },
    { day: 'WED', status: 'completed' },
    { day: 'THU', status: 'completed' },
    { day: 'FRI', status: 'completed' },
    { day: 'SAT', status: 'completed' },
    { day: 'SUN', status: 'active' }
  ];

  return (
    <div className="streak-calendar-panel">
      <div className="streak-header">
        <span className="streak-fire">🔥</span>
        <div className="streak-info">
          <span className="streak-count">{currentStreak} DAY STREAK</span>
          <span className="streak-sub">Log in daily to keep your flame burning!</span>
        </div>
      </div>

      <div className="streak-days-grid">
        {days.map((item, idx) => (
          <div
            key={item.day}
            className={`streak-day-box day-${item.status}`}
          >
            <span className="day-name">{item.day}</span>
            <span className="day-icon">
              {item.status === 'completed' ? '✓' : item.status === 'active' ? '★' : '○'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};
