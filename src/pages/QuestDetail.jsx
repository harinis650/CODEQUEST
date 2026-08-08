import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { PixelPanel } from '../components/ui/PixelCard';
import { PixelButton } from '../components/ui/PixelButton';
import { QUESTS } from '../data/quests';
import { Zap, Coins, HelpCircle, BookOpen, Terminal, ArrowLeft, Shield } from 'lucide-react';
import './QuestDetail.css';

export const QuestDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showHint, setShowHint] = useState(false);

  const quest = QUESTS.find(q => q.id === parseInt(id));

  if (!quest) {
    return (
      <div className="quest-detail-page container retro-grid-bg">
        <PixelPanel title="404 QUEST NOT FOUND">
          <p className="font-body">The dungeon quest you are looking for does not exist.</p>
          <Link to="/quests" style={{ marginTop: '1rem', display: 'inline-block' }}>
            <PixelButton variant="gold">RETURN TO MAP</PixelButton>
          </Link>
        </PixelPanel>
      </div>
    );
  }

  return (
    <div className="quest-detail-page container retro-grid-bg">
      <button className="back-btn font-pixel" onClick={() => navigate('/quests')}>
        <ArrowLeft size={16} /> RETURN TO MAP
      </button>

      <div className="detail-layout">
        <PixelPanel
          title={quest.isBoss ? '👹 BOSS BATTLE BRIEF' : `⚔ QUEST ${quest.id < 10 ? `0${quest.id}` : quest.id} BRIEF`}
          className="detail-panel"
        >
          <div className="detail-header">
            <div className="header-meta font-pixel">
              <span className="cat-badge">{quest.category}</span>
              <span className={`diff-badge diff-${quest.difficulty.toLowerCase()}`}>
                {quest.difficulty}
              </span>
            </div>
            <h1 className="quest-d-title font-pixel">{quest.title}</h1>
          </div>

          <div className="detail-rewards">
            <span className="d-reward reward-xp font-pixel">
              <Zap size={18} /> +{quest.xp} XP REWARD
            </span>
            <span className="d-reward reward-coins font-pixel">
              <Coins size={18} /> +{quest.coins} COINS REWARD
            </span>
          </div>

          <div className="detail-section">
            <h3 className="section-h font-pixel"><Shield size={16} /> QUEST OBJECTIVE</h3>
            <p className="section-p font-body">{quest.description}</p>
          </div>

          <div className="detail-section">
            <h3 className="section-h font-pixel"><BookOpen size={16} /> LEARNING LESSON</h3>
            <p className="section-p font-body">{quest.lesson}</p>
          </div>

          <div className="detail-section">
            <div className="hint-header">
              <h3 className="section-h font-pixel"><HelpCircle size={16} /> QUEST HINT</h3>
              <button
                className="hint-toggle-btn font-pixel"
                onClick={() => setShowHint(!showHint)}
              >
                {showHint ? 'HIDE HINT' : 'REVEAL HINT 💡'}
              </button>
            </div>
            {showHint && (
              <div className="hint-box font-code">
                {quest.hint}
              </div>
            )}
          </div>

          <div className="detail-action">
            <Link to={`/arena/${quest.id}`}>
              <PixelButton variant={quest.isBoss ? 'red' : 'gold'} size="lg" icon={<Terminal size={20} />}>
                [ ENTER CODE ARENA ]
              </PixelButton>
            </Link>
          </div>
        </PixelPanel>
      </div>
    </div>
  );
};
