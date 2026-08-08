import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { PixelButton } from '../components/ui/PixelButton';
import { PixelPanel } from '../components/ui/PixelCard';
import { UserPlus, User, Mail, Lock } from 'lucide-react';
import './Auth.css';

export const Signup = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const { signup } = useGame();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim() || !email.trim() || !password.trim()) {
      setError('Please fill in all fields.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passcodes do not match!');
      return;
    }

    signup(username, email);
    navigate('/dashboard');
  };

  return (
    <div className="auth-page retro-grid-bg">
      <div className="auth-container">
        <PixelPanel title="CHARACTER CREATION" className="auth-panel">
          <div className="auth-header">
            <span className="auth-logo font-pixel">🗡️ CODEQUEST REFORGED</span>
            <h2 className="auth-title font-pixel">CREATE YOUR PLAYER</h2>
            <p className="auth-sub font-code">Forge your hero identity and start your Java adventure.</p>
          </div>

          {error && <div className="auth-error font-code">{error}</div>}

          <form onSubmit={handleSubmit} className="auth-form">
            <div className="form-group">
              <label className="form-label font-pixel">
                <User size={14} /> USERNAME
              </label>
              <input
                type="text"
                className="pixel-input"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g. JAVA_KNIGHT"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label font-pixel">
                <Mail size={14} /> EMAIL
              </label>
              <input
                type="email"
                className="pixel-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="hero@codequest.dev"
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
                placeholder="Set passcode..."
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label font-pixel">
                <Lock size={14} /> CONFIRM PASSWORD
              </label>
              <input
                type="password"
                className="pixel-input"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm passcode..."
                required
              />
            </div>

            <PixelButton
              type="submit"
              variant="gold"
              size="lg"
              className="w-full auth-submit"
              icon={<UserPlus size={18} />}
            >
              [ CREATE CHARACTER ]
            </PixelButton>
          </form>

          <div className="auth-footer">
            <span className="font-body">Already have a player? </span>
            <Link to="/login" className="auth-link font-pixel">
              LOGIN ➔
            </Link>
          </div>
        </PixelPanel>
      </div>
    </div>
  );
};
