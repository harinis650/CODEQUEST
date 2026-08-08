import React, { useState } from 'react';
import { useGame } from '../context/GameContext';
import { QuestCard } from '../components/quest/QuestCard';
import { PixelPanel } from '../components/ui/PixelCard';
import { QUESTS } from '../data/quests';
import { LEVELS } from '../data/levels';
import { Map, Shield, Lock, CheckCircle } from 'lucide-react';
import './QuestMap.css';

export const QuestMap = () => {
  const { user } = useGame();
  const [selectedLevelId, setSelectedLevelId] = useState(null);

  const completedSet = new Set(user.completedQuests);

  // Filter quests by selected level if any
  const displayedQuests = selectedLevelId
    ? QUESTS.filter(q => q.levelId === selectedLevelId)
    : QUESTS;

  return (
    <div className="questmap-page container retro-grid-bg">
      <div className="map-header">
        <span className="font-code text-green">// JAVA WORLD EXPLORER</span>
        <h1 className="font-pixel map-title">⚔ QUEST MAP</h1>
        <p className="font-pixel map-subtitle text-gold">CHOOSE YOUR BATTLE.</p>
      </div>

      {/* WORLD REGIONS GAME PATH MAP */}
      <div className="game-path-container">
        <h2 className="path-title font-pixel">JAVA WORLD REGIONS</h2>
        <div className="path-nodes">
          {LEVELS.map((level, idx) => {
            const levelQuests = QUESTS.filter(q => q.levelId === level.id);
            const isLevelCleared = levelQuests.every(q => completedSet.has(q.id));
            const isUnlocked = user.level >= level.minLevel;
            const isSelected = selectedLevelId === level.id;

            return (
              <React.Fragment key={level.id}>
                <div
                  className={`level-node ${level.isBoss ? 'boss-node' : ''} ${isLevelCleared ? 'cleared-node' : isUnlocked ? 'unlocked-node' : 'locked-node'} ${isSelected ? 'selected-node' : ''}`}
                  onClick={() => setSelectedLevelId(isSelected ? null : level.id)}
                >
                  <span className="node-icon">{level.icon}</span>
                  <span className="node-lvl font-pixel">LV 0{level.id}</span>
                  <span className="node-title font-pixel">{level.title}</span>
                  <span className="node-status font-code">
                    {isLevelCleared ? '✓ CLEARED' : isUnlocked ? '★ UNLOCKED' : '🔒 LOCKED'}
                  </span>
                </div>
                {idx < LEVELS.length - 1 && <div className="path-line">────</div>}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* FILTER CONTROLS */}
      <div className="map-filter-bar">
        <span className="font-pixel filter-label">FILTER REGION:</span>
        <button
          className={`filter-chip ${selectedLevelId === null ? 'active' : ''}`}
          onClick={() => setSelectedLevelId(null)}
        >
          ALL QUESTS ({QUESTS.length})
        </button>
        {LEVELS.map(lvl => (
          <button
            key={lvl.id}
            className={`filter-chip ${selectedLevelId === lvl.id ? 'active' : ''}`}
            onClick={() => setSelectedLevelId(lvl.id)}
          >
            LV 0{lvl.id}: {lvl.title}
          </button>
        ))}
      </div>

      {/* QUEST CARDS GRID */}
      <div className="quest-grid">
        {displayedQuests.map((quest) => {
          const isUnlocked = quest.id === 1 || completedSet.has(quest.id - 1) || completedSet.has(quest.id);
          const isCompleted = completedSet.has(quest.id);

          return (
            <QuestCard
              key={quest.id}
              quest={quest}
              isUnlocked={isUnlocked}
              isCompleted={isCompleted}
            />
          );
        })}
      </div>
    </div>
  );
};
