import React from 'react';
import { sounds } from '../../utils/sound';
import './PixelButton.css';

export const PixelButton = ({
  children,
  onClick,
  variant = 'gold', // 'gold', 'red', 'green', 'dark'
  size = 'md', // 'sm', 'md', 'lg'
  disabled = false,
  className = '',
  type = 'button',
  icon
}) => {
  const handleClick = (e) => {
    if (disabled) return;
    sounds.playClick();
    if (onClick) onClick(e);
  };

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={handleClick}
      className={`pixel-btn pixel-btn-${variant} pixel-btn-${size} ${disabled ? 'pixel-btn-disabled' : ''} ${className}`}
    >
      {icon && <span className="pixel-btn-icon">{icon}</span>}
      <span className="pixel-btn-text">{children}</span>
    </button>
  );
};
