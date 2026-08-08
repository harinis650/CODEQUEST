import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { PixelButton } from '../components/ui/PixelButton';
import { PixelPanel } from '../components/ui/PixelCard';
import { LogIn, User, Lock } from 'lucide-react';
import './Auth.css';

export const Login = () => {
  const [username, setUsername] = useState('CODEWARRIOR');
  const [password, setPassword] = useState('password123');
  const [error, setError] = useState('');
  const { login } = useGame();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim() || !password.trim()) {
      setError('Please fill in all player credentials.');
      return;
    }

    login(username, password);
    navigate('/dashboard');
  };

  return (
    <div className="auth-page retro-grid-bg">
      <div className="auth-container">
        <PixelPanel title="PLAYER LOGIN" className="auth-panel">
          <div className="auth-header">
            <span className="auth-logo font-pixel">🗡️ CODEQUEST REFORGED</span>
            <h2 className="auth-title font-pixel">WELCOME BACK, CODER.</h2>
            <p className="auth-sub font-code">Enter your credentials to access Java World.</p>
          </div>

          {error && <div className="auth-error font-code">{error}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label className="form-label font-pixel">
                <User size={14} /> USERNAME / EMAIL
              </label>
              <input
                type="text"
                className="pixel-input"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter player handle..."
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label font-pixel">
                <Lock size={14} /> PASSWORD
              </label>
              <input
                type="password"
                className="pixel-input"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter passcode..."
                required
              />
            </div>

            <PixelButton
              type="submit"
              variant="gold"
              size="lg"
              className="w-full auth-submit"
              icon={<LogIn size={18} />}
            >
              [ ENTER THE WORLD ]
            </PixelButton>
          </form>

          <div className="auth-footer">
            <span className="font-body">New to CodeQuest? </span>
            <Link to="/signup" className="auth-link font-pixel">
              CREATE CHARACTER ➔
            </Link>
          </div>
        </PixelPanel>
      </div>
    </div>
  );
};
