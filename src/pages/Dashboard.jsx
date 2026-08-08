import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { PixelPanel, PixelCard } from '../components/ui/PixelCard';
import { PixelButton } from '../components/ui/PixelButton';
import { XPBar } from '../components/ui/XPBar';
import { QuestCard } from '../components/quest/QuestCard';
import { StreakCalendar } from '../components/profile/StreakCalendar';
import { QUESTS } from '../data/quests';
import { ACHIEVEMENTS } from '../data/achievements';
import { DAILY_CHALLENGE } from '../data/dailyChallenges';
import { Zap, Coins, Flame, Trophy, Play, CheckCircle, Clock } from 'lucide-react';
import './Dashboard.css';

export const Dashboard = () => {
  const { user } = useGame();
  const [timeLeft, setTimeLeft] = useState('23:14:32');

  // Find active / next quest
  const completedSet = new Set(user.completedQuests);
  const currentQuest = QUESTS.find(q => !completedSet.has(q.id)) || QUESTS[QUESTS.length - 1];
  const nextQuest = QUESTS.find(q => q.id > currentQuest.id && !completedSet.has(q.id));

  // Daily Challenge timer countdown simulation
  useEffect(() => {
    let seconds = 23 * 3600 + 14 * 60 + 32;
    const interval = setInterval(() => {
      seconds--;
      if (seconds < 0) seconds = 24 * 3600;
      const h = Math.floor(seconds / 3600);
      const m = Math.floor((seconds % 3600) / 60);
      const s = seconds % 60;
      setTimeLeft(`${h < 10 ? '0' + h : h}:${m < 10 ? '0' + m : m}:${s < 10 ? '0' + s : s}`);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const userAchievements = ACHIEVEMENTS.filter(a => user.achievements.includes(a.id));

  return (
    <div className="dashboard-page container retro-grid-bg">
      {/* RPG HUD HEADER */}
      <div className="dash-header">
        <div className="dash-welcome">
          <span className="font-code text-green">// HERO DASHBOARD</span>
          <h1 className="font-pixel dash-title">
            WELCOME BACK, <span className="text-gold">{user.username}</span>
          </h1>
        </div>

        {/* HUD CARDS GRID */}
        <div className="hud-cards-grid">
          <PixelCard variant="gold" className="hud-stat-card">
            <span className="hud-stat-label font-pixel">LEVEL</span>
            <span className="hud-stat-val font-pixel text-gold">LV 0{user.level}</span>
          </PixelCard>

          <PixelCard variant="default" className="hud-stat-card">
            <span className="hud-stat-label font-pixel">EXPERIENCE</span>
            <span className="hud-stat-val font-pixel text-gold">⚡ {user.xp} XP</span>
          </PixelCard>

          <PixelCard variant="default" className="hud-stat-card">
            <span className="hud-stat-label font-pixel">COINS</span>
            <span className="hud-stat-val font-pixel" style={{ color: '#FFDF00' }}>🪙 {user.coins}</span>
          </PixelCard>

          <PixelCard variant="red" className="hud-stat-card">
            <span className="hud-stat-label font-pixel">STREAK</span>
            <span className="hud-stat-val font-pixel text-red">🔥 {user.streak} DAYS</span>
          </PixelCard>
        </div>
      </div>

      {/* XP LEVEL PROGRESS BAR */}
      <PixelPanel title="HERO LEVEL PROGRESSION" className="dash-xp-panel">
        <XPBar totalXP={user.xp} />
      </PixelPanel>

      {/* MAIN DASHBOARD CONTENT GRID */}
      <div className="dash-grid">
        {/* LEFT COLUMN: ACTIVE QUEST & NEXT QUEST */}
        <div className="dash-col-main">
          {/* CURRENT QUEST */}
          <div className="dash-section-box">
            <div className="dash-section-title font-pixel">
              <Zap size={18} /> CURRENT QUEST
            </div>
            <QuestCard
              quest={currentQuest}
              isUnlocked={true}
              isCompleted={completedSet.has(currentQuest.id)}
            />
          </div>

          {/* NEXT QUEST */}
          {nextQuest && (
            <div className="dash-section-box">
              <div className="dash-section-title font-pixel">
                <Play size={18} /> UPCOMING QUEST
              </div>
              <QuestCard
                quest={nextQuest}
                isUnlocked={completedSet.has(currentQuest.id)}
                isCompleted={completedSet.has(nextQuest.id)}
              />
            </div>
          )}
        </div>

        {/* RIGHT COLUMN: STREAK, DAILY CHALLENGE, ACHIEVEMENTS */}
        <div className="dash-col-side">
          {/* STREAK WIDGET */}
          <StreakCalendar currentStreak={user.streak} />

          {/* DAILY CHALLENGE CARD */}
          <PixelCard variant="gold" className="daily-challenge-card">
            <div className="daily-card-header">
              <span className="daily-badge font-pixel">🔥 DAILY CHALLENGE</span>
              <span className="daily-timer font-code"><Clock size={14} /> {timeLeft}</span>
            </div>
            <h3 className="daily-title font-pixel">{DAILY_CHALLENGE.title}</h3>
            <p className="daily-desc font-body">{DAILY_CHALLENGE.description}</p>
            <div className="daily-reward font-pixel">
              <Zap size={14} /> +{DAILY_CHALLENGE.xpReward} XP | 🪙 +{DAILY_CHALLENGE.coinReward}
            </div>
            <Link to={`/arena/${currentQuest.id}`}>
              <PixelButton variant="gold" size="sm" className="w-full">
                ACCEPT DAILY CHALLENGE
              </PixelButton>
            </Link>
          </PixelCard>

          {/* RECENT ACHIEVEMENTS */}
          <PixelPanel title="RECENT ACHIEVEMENTS">
            <div className="achievements-mini-list">
              {userAchievements.length === 0 ? (
                <p className="font-body text-muted">No achievements unlocked yet. Complete quests to earn badges!</p>
              ) : (
                userAchievements.slice(0, 3).map(ach => (
                  <div key={ach.id} className="ach-mini-item">
                    <span className="ach-mini-icon">{ach.icon}</span>
                    <div className="ach-mini-text">
                      <span className="ach-mini-title font-pixel">{ach.title}</span>
                      <span className="ach-mini-desc font-body">{ach.description}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </PixelPanel>
        </div>
      </div>
    </div>
  );
};
