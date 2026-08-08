import React from 'react';
import { useGame } from '../context/GameContext';
import { PixelPanel } from '../components/ui/PixelCard';
import { LEADERBOARD_DATA } from '../data/leaderboard';
import { Trophy, Award, Zap, Shield } from 'lucide-react';
import './Leaderboard.css';

export const Leaderboard = () => {
  const { user } = useGame();

  // Insert or update current player rank in leaderboard
  const sortedLeaderboard = LEADERBOARD_DATA.map(item => {
    if (item.isCurrentPlayer) {
      return {
        ...item,
        name: user.username,
        level: user.level,
        xp: user.xp,
        quests: user.completedQuests.length,
        avatar: user.avatar || '⚔️'
      };
    }
    return item;
  }).sort((a, b) => b.xp - a.xp).map((item, idx) => ({ ...item, rank: idx + 1 }));

  return (
    <div className="leaderboard-page container retro-grid-bg">
      <div className="lb-header">
        <span className="font-code text-green">// ARCADE SCOREBOARD</span>
        <h1 className="font-pixel lb-title">🏆 HALL OF LEGENDS</h1>
        <p className="font-pixel lb-sub text-gold">THE TOP JAVA WARRIORS OF ALL TIME</p>
      </div>

      <div className="lb-layout">
        <PixelPanel title="GLOBAL SCOREBOARD" className="lb-panel">
          <div className="lb-table">
            <div className="lb-tr lb-th font-pixel">
              <span className="lb-td td-rank">RANK</span>
              <span className="lb-td td-player">PLAYER</span>
              <span className="lb-td td-level">LEVEL</span>
              <span className="lb-td td-xp">XP</span>
              <span className="lb-td td-quests">QUESTS</span>
            </div>

            {sortedLeaderboard.map((player) => {
              const isUser = player.name === user.username;
              return (
                <div
                  key={player.name}
                  className={`lb-tr lb-tb ${isUser ? 'current-player-row' : ''} rank-${player.rank}`}
                >
                  <span className="lb-td td-rank font-pixel">
                    {player.rank === 1 ? '🥇 01' : player.rank === 2 ? '🥈 02' : player.rank === 3 ? '🥉 03' : player.rank < 10 ? `0${player.rank}` : player.rank}
                  </span>
                  <span className="lb-td td-player font-pixel">
                    <span className="player-avatar">{player.avatar}</span>
                    <span className="player-name">{player.name}</span>
                    {isUser && <span className="you-tag font-pixel">[YOU]</span>}
                  </span>
                  <span className="lb-td td-level font-pixel">LV {player.level < 10 ? `0${player.level}` : player.level}</span>
                  <span className="lb-td td-xp font-pixel text-gold">{player.xp.toLocaleString()} XP</span>
                  <span className="lb-td td-quests font-pixel">{player.quests} CLEARED</span>
                </div>
              );
            })}
          </div>
        </PixelPanel>
      </div>
    </div>
  );
};
