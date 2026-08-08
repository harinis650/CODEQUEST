import React from 'react';
import { Link } from 'react-router-dom';
import { PixelCard } from '../ui/PixelCard';
import { PixelButton } from '../ui/PixelButton';
import { Check, Lock, Zap, Coins } from 'lucide-react';
import './QuestCard.css';

export const QuestCard = ({ quest, isUnlocked, isCompleted }) => {
  const isBoss = quest.isBoss;

  return (
    <PixelCard
      variant={isBoss ? 'boss' : isCompleted ? 'gold' : isUnlocked ? 'default' : 'default'}
      className={`quest-card ${!isUnlocked ? 'locked-quest shake-on-hover' : ''}`}
    >
      <div className="quest-card-header">
        <span className="quest-num">
          {isBoss ? '👹 BOSS BATTLE' : `QUEST ${quest.id < 10 ? `0${quest.id}` : quest.id}`}
        </span>
        <span className={`quest-difficulty diff-${quest.difficulty.toLowerCase()}`}>
          {quest.difficulty}
        </span>
      </div>

      <h3 className="quest-title">{quest.title}</h3>
      <p className="quest-desc">{quest.description}</p>

      <div className="quest-rewards">
        <span className="reward-item reward-xp">
          <Zap size={14} /> +{quest.xp} XP
        </span>
        <span className="reward-item reward-coins">
          <Coins size={14} /> +{quest.coins} COINS
        </span>
      </div>

      <div className="quest-card-footer">
        {isCompleted ? (
          <div className="quest-status status-cleared">
            <Check size={16} /> CLEARED
          </div>
        ) : isUnlocked ? (
          <Link to={`/quest/${quest.id}`}>
            <PixelButton variant={isBoss ? 'red' : 'gold'} size="sm">
              ⚔ START QUEST
            </PixelButton>
          </Link>
        ) : (
          <div className="quest-status status-locked">
            <Lock size={16} /> LOCKED
          </div>
        )}
      </div>
    </PixelCard>
  );
};
