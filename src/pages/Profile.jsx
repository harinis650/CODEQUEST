import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { PixelPanel, PixelCard } from '../components/ui/PixelCard';
import { PixelButton } from '../components/ui/PixelButton';
import { XPBar } from '../components/ui/XPBar';
import { StreakCalendar } from '../components/profile/StreakCalendar';
import { ACHIEVEMENTS } from '../data/achievements';
import { User, Shield, Zap, Coins, Flame, Award, LogOut, Check, Lock } from 'lucide-react';
import './Profile.css';

export const Profile = () => {
  const { user, logout } = useGame();
  const navigate = useNavigate();
  const [avatar, setAvatar] = useState(user?.avatar || '⚔️');

  if (!user) return null;

  const avatarOptions = ['⚔️', '🧙‍♂️', '🥷', '🛡️', '🤖', '🔮', '👑', '⚡'];
  const unlockedSet = new Set(user.achievements || []);

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <div className="profile-page container retro-grid-bg">
      <div className="prof-header">
        <span className="font-code text-green">// HERO CARD</span>
        <h1 className="font-pixel prof-title">PLAYER PROFILE</h1>
      </div>

      <div className="prof-layout">
        {/* LEFT COLUMN: HERO CHARACTER CARD & AVATAR PICKER */}
        <div className="prof-col-side">
          <PixelPanel title="CHARACTER CARD" className="hero-card-panel">
            <div className="avatar-display-box">
              <span className="avatar-large">{avatar}</span>
              <div className="avatar-picker">
                {avatarOptions.map(opt => (
                  <button
                    key={opt}
                    className={`avatar-opt ${avatar === opt ? 'active' : ''}`}
                    onClick={() => setAvatar(opt)}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>

            <div className="hero-info-box font-pixel">
              <h2 className="hero-handle text-gold">{user.username}</h2>
              <p className="hero-email font-code">{user.email}</p>
              <div className="hero-level-chip">LV {user.level < 10 ? `0${user.level}` : user.level} HERO</div>
            </div>

            <div className="prof-logout-wrapper">
              <PixelButton
                variant="red"
                size="md"
                className="w-full"
                onClick={handleLogout}
                icon={<LogOut size={16} />}
              >
                LOGOUT SESSION
              </PixelButton>
            </div>
          </PixelPanel>

          <StreakCalendar currentStreak={user.streak} />
        </div>

        {/* RIGHT COLUMN: STATS & ACHIEVEMENTS GRID */}
        <div className="prof-col-main">
          {/* STATS OVERVIEW */}
          <PixelPanel title="RPG STATS & PROGRESSION">
            <div className="prof-xp-wrapper">
              <XPBar totalXP={user.xp} />
            </div>

            <div className="prof-stats-grid">
              <div className="prof-stat-box">
                <span className="stat-icon text-gold"><Zap size={20} /></span>
                <div className="stat-text">
                  <span className="stat-val font-pixel">{user.xp} XP</span>
                  <span className="stat-lbl font-pixel">TOTAL EXPERIENCE</span>
                </div>
              </div>

              <div className="prof-stat-box">
                <span className="stat-icon" style={{ color: '#FFDF00' }}><Coins size={20} /></span>
                <div className="stat-text">
                  <span className="stat-val font-pixel">{user.coins}</span>
                  <span className="stat-lbl font-pixel">COINS BALANCE</span>
                </div>
              </div>

              <div className="prof-stat-box">
                <span className="stat-icon text-red"><Flame size={20} /></span>
                <div className="stat-text">
                  <span className="stat-val font-pixel">{user.streak} DAYS</span>
                  <span className="stat-lbl font-pixel">ACTIVE STREAK</span>
                </div>
              </div>

              <div className="prof-stat-box">
                <span className="stat-icon text-green"><Award size={20} /></span>
                <div className="stat-text">
                  <span className="stat-val font-pixel">{(user.completedQuests || []).length} / 16</span>
                  <span className="stat-lbl font-pixel">QUESTS CLEARED</span>
                </div>
              </div>
            </div>
          </PixelPanel>

          {/* ACHIEVEMENTS GRID */}
          <PixelPanel title={`ACHIEVEMENT SHOWCASE (${unlockedSet.size}/${ACHIEVEMENTS.length})`}>
            <div className="achievements-full-grid">
              {ACHIEVEMENTS.map((ach) => {
                const isUnlocked = unlockedSet.has(ach.id);
                return (
                  <div
                    key={ach.id}
                    className={`ach-card ${isUnlocked ? 'ach-unlocked' : 'ach-locked'}`}
                  >
                    <div className="ach-card-top">
                      <span className="ach-icon">{ach.icon}</span>
                      <span className="ach-badge font-pixel">
                        {isUnlocked ? <Check size={14} /> : <Lock size={14} />}
                      </span>
                    </div>

                    <h4 className="ach-title font-pixel">{ach.title}</h4>
                    <p className="ach-desc font-body">{ach.description}</p>

                    <div className="ach-reward font-pixel">
                      REWARD: +{ach.xpReward} XP | +{ach.coinReward} COINS
                    </div>
                  </div>
                );
              })}
            </div>
          </PixelPanel>
        </div>
      </div>
    </div>
  );
};
