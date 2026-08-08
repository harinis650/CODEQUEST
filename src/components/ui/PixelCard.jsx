import React from 'react';
import './PixelCard.css';

export const PixelCard = ({
  children,
  variant = 'default', // 'default', 'gold', 'red', 'boss'
  className = '',
  onClick,
  hoverable = false
}) => {
  return (
    <div
      onClick={onClick}
      className={`pixel-card pixel-card-${variant} ${hoverable ? 'pixel-card-hover' : ''} ${className}`}
    >
      {children}
    </div>
  );
};

export const PixelPanel = ({ children, title, className = '', headerExtra }) => {
  return (
    <div className={`pixel-panel ${className}`}>
      {title && (
        <div className="pixel-panel-header">
          <span className="pixel-panel-title">{title}</span>
          {headerExtra && <div className="pixel-panel-extra">{headerExtra}</div>}
        </div>
      )}
      <div className="pixel-panel-body">{children}</div>
    </div>
  );
};
