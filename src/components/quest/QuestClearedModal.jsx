import React from 'react';
import { Link } from 'react-router-dom';
import { PixelButton } from '../ui/PixelButton';
import { XPBar } from '../ui/XPBar';
import { useGame } from '../../context/GameContext';
import { Trophy, Zap, Coins, ArrowRight, Map } from 'lucide-react';
import './QuestClearedModal.css';

export const QuestClearedModal = ({ quest, completionResult, onClose, nextQuestId }) => {
  const { user } = useGame();
  const { leveledUp, oldLevel, newLevel } = completionResult || {};

  return (
    <div className="victory-overlay">
      <div className="victory-card animate-level-up">
        <div className="victory-header">
          <span className="victory-stars">★ ★ ★</span>
          <h2 className="victory-title">★ QUEST CLEARED ★</h2>
          <span className="victory-subtitle">{quest.title}</span>
        </div>

        {leveledUp && (
          <div className="level-up-banner">
            <Trophy size={32} className="level-up-trophy" />
            <div className="level-up-text">
              <h3>LEVEL UP!</h3>
              <p>LV {oldLevel} → LV {newLevel}</p>
            </div>
          </div>
        )}

        <div className="rewards-grid">
          <div className="reward-box reward-box-xp">
            <Zap size={24} />
            <span className="reward-val">+{quest.xp} XP</span>
          </div>
          <div className="reward-box reward-box-coins">
            <Coins size={24} />
            <span className="reward-val">+{quest.coins} COINS</span>
          </div>
        </div>

        <div className="victory-xp-bar">
          <XPBar totalXP={user.xp} />
        </div>

        <div className="victory-actions">
          {nextQuestId ? (
            <Link to={`/quest/${nextQuestId}`} onClick={onClose}>
              <PixelButton variant="gold" size="lg" icon={<ArrowRight size={18} />}>
                NEXT QUEST
              </PixelButton>
            </Link>
          ) : (
            <Link to="/quests" onClick={onClose}>
              <PixelButton variant="gold" size="lg" icon={<Map size={18} />}>
                VIEW QUEST MAP
              </PixelButton>
            </Link>
          )}

          <Link to="/quests" onClick={onClose}>
            <PixelButton variant="dark" size="md">
              RETURN TO MAP
            </PixelButton>
          </Link>
        </div>
      </div>
    </div>
  );
};
