import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { CodeEditor } from '../components/arena/CodeEditor';
import { TestConsole } from '../components/arena/TestConsole';
import { QuestClearedModal } from '../components/quest/QuestClearedModal';
import { QUESTS } from '../data/quests';
import { validateJavaCode } from '../utils/javaValidator';
import { sounds } from '../utils/sound';
import { ArrowLeft, Zap, Coins, Shield, HelpCircle, BookOpen } from 'lucide-react';
import './Arena.css';

export const Arena = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, handleQuestCompletion } = useGame();

  const questId = parseInt(id) || 1;
  const quest = QUESTS.find(q => q.id === questId) || QUESTS[0];

  const [code, setCode] = useState(quest.starterCode);
  const [validationResult, setValidationResult] = useState(null);
  const [isRunning, setIsRunning] = useState(false);
  const [showVictoryModal, setShowVictoryModal] = useState(false);
  const [completionResult, setCompletionResult] = useState(null);
  const [showHint, setShowHint] = useState(false);

  // Reset code when quest changes
  useEffect(() => {
    setCode(quest.starterCode);
    setValidationResult(null);
    setShowVictoryModal(false);
  }, [quest]);

  const handleRun = () => {
    setIsRunning(true);
    sounds.playClick();
    setTimeout(() => {
      const result = validateJavaCode(code, quest);
      setValidationResult(result);
      setIsRunning(false);
      if (result.passed) {
        sounds.playSuccess();
      } else {
        sounds.playError();
      }
    }, 600);
  };

  const handleSubmit = () => {
    setIsRunning(true);
    sounds.playClick();
    setTimeout(() => {
      const result = validateJavaCode(code, quest);
      setValidationResult(result);
      setIsRunning(false);

      if (result.passed) {
        const compResult = handleQuestCompletion(quest);
        setCompletionResult(compResult);
        setShowVictoryModal(true);
      } else {
        sounds.playError();
      }
    }, 800);
  };

  const nextQuest = QUESTS.find(q => q.id === questId + 1);

  return (
    <div className="arena-page retro-grid-bg">
      {/* TOP ARENA HUD HEADER */}
      <div className="arena-hud">
        <div className="arena-hud-left">
          <button className="back-link font-pixel" onClick={() => navigate('/quests')}>
            <ArrowLeft size={16} /> QUEST MAP
          </button>
          <span className="arena-quest-tag font-pixel">
            {quest.isBoss ? '👹 BOSS BATTLE' : `QUEST ${quest.id < 10 ? `0${quest.id}` : quest.id}`}
          </span>
          <h2 className="arena-quest-title font-pixel">{quest.title}</h2>
        </div>

        <div className="arena-hud-right font-pixel">
          <span className="arena-stat text-gold"><Zap size={14} /> +{quest.xp} XP</span>
          <span className="arena-stat text-yellow"><Coins size={14} /> +{quest.coins} COINS</span>
        </div>
      </div>

      {/* SPLIT SCREEN WORKSPACE */}
      <div className="arena-workspace">
        {/* LEFT PANEL: QUEST DESCRIPTION & LESSON */}
        <div className="arena-brief-panel">
          <div className="brief-header">
            <span className="cat-chip font-pixel">{quest.category}</span>
            <span className={`diff-chip diff-${quest.difficulty.toLowerCase()} font-pixel`}>
              {quest.difficulty}
            </span>
          </div>

          <div className="brief-section">
            <h3 className="brief-h font-pixel"><Shield size={14} /> OBJECTIVE</h3>
            <p className="brief-p font-body">{quest.description}</p>
          </div>

          <div className="brief-section">
            <h3 className="brief-h font-pixel"><BookOpen size={14} /> LESSON</h3>
            <p className="brief-p font-body">{quest.lesson}</p>
          </div>

          <div className="brief-section">
            <div className="hint-bar">
              <h3 className="brief-h font-pixel"><HelpCircle size={14} /> HINT</h3>
              <button
                className="hint-btn font-pixel"
                onClick={() => setShowHint(!showHint)}
              >
                {showHint ? 'HIDE' : 'REVEAL 💡'}
              </button>
            </div>
            {showHint && (
              <div className="arena-hint-box font-code">
                {quest.hint}
              </div>
            )}
          </div>
        </div>

        {/* RIGHT PANEL: CODE EDITOR & TEST CONSOLE */}
        <div className="arena-editor-col">
          <div className="editor-top-wrapper">
            <CodeEditor
              code={code}
              setCode={setCode}
              onRun={handleRun}
              onSubmit={handleSubmit}
              isRunning={isRunning}
            />
          </div>

          <div className="console-bottom-wrapper">
            <TestConsole
              validationResult={validationResult}
              isRunning={isRunning}
            />
          </div>
        </div>
      </div>

      {/* VICTORY OVERLAY MODAL */}
      {showVictoryModal && (
        <QuestClearedModal
          quest={quest}
          completionResult={completionResult}
          onClose={() => setShowVictoryModal(false)}
          nextQuestId={nextQuest?.id}
        />
      )}
    </div>
  );
};
