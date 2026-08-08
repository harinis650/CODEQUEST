import React from 'react';
import { useGame } from '../../context/GameContext';
import './ToastContainer.css';

export const ToastContainer = () => {
  const { toasts, removeToast } = useGame();

  if (toasts.length === 0) return null;

  return (
    <div className="toast-container">
      {toasts.map(toast => (
        <div
          key={toast.id}
          className={`toast-item toast-${toast.type}`}
          onClick={() => removeToast(toast.id)}
        >
          <span className="toast-icon">{toast.icon || '⚡'}</span>
          <div className="toast-content">
            <h4 className="toast-title">{toast.title}</h4>
            <p className="toast-msg">{toast.message}</p>
          </div>
        </div>
      ))}
    </div>
  );
};
