import React from 'react';
import { Link } from 'react-router-dom';
import { PixelButton } from '../components/ui/PixelButton';
import { PixelCard } from '../components/ui/PixelCard';
import { LEVELS } from '../data/levels';
import { Shield, Zap, Trophy, Flame, ChevronRight, Play, Award, Code2 } from 'lucide-react';
import './Home.css';

export const Home = () => {
  return (
    <div className="home-page retro-grid-bg">
      {/* HERO SECTION */}
      <section className="hero-section container">
        <div className="hero-content">
          <div className="hero-tag font-code">// WELCOME, CODER</div>
          <h1 className="hero-title">CODEQUEST</h1>
          <h2 className="hero-headline">
            LEARN JAVA.<br />
            COMPLETE QUESTS.<br />
            <span className="text-gold">BECOME THE BOSS.</span>
          </h2>
          <p className="hero-desc">
            Master Java through retro quests, coding challenges, boss battles, and real problem solving in an RPG world.
          </p>

          <div className="hero-ctas">
            <Link to="/quests">
              <PixelButton variant="gold" size="lg" icon={<Zap size={20} />}>
                ⚔ START YOUR QUEST
              </PixelButton>
            </Link>
            <Link to="/quests">
              <PixelButton variant="dark" size="lg" icon={<ChevronRight size={20} />}>
                VIEW QUEST MAP
              </PixelButton>
            </Link>
          </div>
        </div>

        {/* HERO GRAPHIC WITH FLOATING STATS */}
        <div className="hero-graphic-wrapper">
          <div className="cyber-frame">
            <div className="warrior-avatar-large">
              <span>🧙‍♂️</span>
              <div className="mana-glow"></div>
            </div>
            
            {/* FLOATING STAT BADGES */}
            <div className="floating-stat float-1 animate-float">
              <Zap size={14} /> +150 XP
            </div>
            <div className="floating-stat float-2 animate-float" style={{ animationDelay: '1s' }}>
              <Trophy size={14} /> LEVEL UP!
            </div>
            <div className="floating-stat float-3 animate-float" style={{ animationDelay: '1.5s' }}>
              <Award size={14} /> QUEST CLEARED
            </div>
            <div className="floating-stat float-4 animate-float" style={{ animationDelay: '0.5s' }}>
              <Flame size={14} /> 7 DAY STREAK
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section className="how-it-works-section container">
        <div className="section-header">
          <span className="section-subtitle font-code">// GAMEPLAY LOOP</span>
          <h2 className="section-title">HOW IT WORKS</h2>
        </div>

        <div className="stages-grid">
          <div className="stage-card">
            <span className="stage-num font-pixel">01</span>
            <div className="stage-icon">⚔️</div>
            <h3 className="stage-title font-pixel">ENTER THE WORLD</h3>
            <p className="stage-desc">Create your character, pick your path, and enter Java World.</p>
          </div>

          <div className="stage-connector">➔</div>

          <div className="stage-card">
            <span className="stage-num font-pixel">02</span>
            <div className="stage-icon">📜</div>
            <h3 className="stage-title font-pixel">COMPLETE QUESTS</h3>
            <p className="stage-desc">Solve real Java challenges in the Code Arena with instant test feedback.</p>
          </div>

          <div className="stage-connector">➔</div>

          <div className="stage-card">
            <span className="stage-num font-pixel">03</span>
            <div className="stage-icon">⚡</div>
            <h3 className="stage-title font-pixel">EARN XP & COINS</h3>
            <p className="stage-desc">Gain experience points, coins, level up your stats, and unlock achievements.</p>
          </div>

          <div className="stage-connector">➔</div>

          <div className="stage-card stage-boss">
            <span className="stage-num font-pixel">04</span>
            <div className="stage-icon">👹</div>
            <h3 className="stage-title font-pixel">DEFEAT BOSSES</h3>
            <p className="stage-desc">Face the Java Overlord in epic boss challenges and climb the Hall of Legends.</p>
          </div>
        </div>
      </section>

      {/* JAVA WORLD WORLDS PREVIEW */}
      <section className="worlds-section container">
        <div className="section-header">
          <span className="section-subtitle font-code">// EXPLORE THE MAP</span>
          <h2 className="section-title">JAVA WORLD REGIONS</h2>
        </div>

        <div className="worlds-grid">
          {LEVELS.map((level) => (
            <PixelCard
              key={level.id}
              variant={level.isBoss ? 'boss' : 'default'}
              hoverable
              className="world-card"
            >
              <div className="world-header">
                <span className="world-icon">{level.icon}</span>
                <span className="world-lvl font-pixel">LEVEL 0{level.id}</span>
              </div>
              <h3 className="world-title font-pixel">{level.title}</h3>
              <p className="world-subtitle">{level.subtitle}</p>
              <div className="world-footer">
                <span className="world-quests font-pixel">{level.questIds.length} QUESTS</span>
                <Link to="/quests">
                  <span className="world-enter font-pixel">ENTER ➔</span>
                </Link>
              </div>
            </PixelCard>
          ))}
        </div>
      </section>

      {/* CTA BANNER */}
      <section className="cta-banner container">
        <div className="cta-box">
          <h2 className="cta-title font-pixel">READY TO BECOME A JAVA LEGEND?</h2>
          <p className="cta-sub font-code">Join thousands of coders inside CodeQuest today.</p>
          <Link to="/quests">
            <PixelButton variant="gold" size="lg">
              ⚔ START YOUR QUEST NOW
            </PixelButton>
          </Link>
        </div>
      </section>
    </div>
  );
};
