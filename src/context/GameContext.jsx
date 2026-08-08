import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  getStoredUser,
  saveStoredUser,
  getStoredSettings,
  saveStoredSettings,
  clearAllCodeQuestData,
  DEFAULT_USER
} from '../utils/storage';
import { calculateLevel } from '../utils/xpCalculator';
import { ACHIEVEMENTS } from '../data/achievements';
import { sounds } from '../utils/sound';

const GameContext = createContext();

export const GameProvider = ({ children }) => {
  const [user, setUser] = useState(getStoredUser());
  const [settings, setSettings] = useState(getStoredSettings());
  const [toasts, setToasts] = useState([]);
  const [levelUpModal, setLevelUpModal] = useState(null);

  const isAuthenticated = !!user;

  useEffect(() => {
    if (user) {
      saveStoredUser(user);
    }
  }, [user]);

  useEffect(() => {
    saveStoredSettings(settings);
    sounds.setEnabled(settings.soundEnabled);
  }, [settings]);

  const addToast = (title, message, type = 'info', icon = '⚡') => {
    const id = Date.now() + Math.random();
    setToasts(prev => [...prev, { id, title, message, type, icon }]);
    setTimeout(() => {
      removeToast(id);
    }, 4000);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const toggleSound = () => {
    const newSound = !settings.soundEnabled;
    setSettings(prev => ({ ...prev, soundEnabled: newSound }));
    sounds.setEnabled(newSound);
    if (newSound) sounds.playClick();
  };

  const toggleCRT = () => {
    setSettings(prev => ({ ...prev, crtEnabled: !prev.crtEnabled }));
  };

  // Complete a quest logic
  const handleQuestCompletion = (quest) => {
    if (!user) return { alreadyCompleted: false, leveledUp: false };

    if (user.completedQuests.includes(quest.id)) {
      addToast("QUEST REVISITED", `Completed ${quest.title} again!`, 'info', '⚔️');
      return { alreadyCompleted: true, leveledUp: false };
    }

    const prevLevel = user.level;
    const newXP = user.xp + quest.xp;
    const newCoins = user.coins + quest.coins;
    const newCompleted = [...user.completedQuests, quest.id];
    const newLevel = calculateLevel(newXP);
    const leveledUp = newLevel > prevLevel;

    // Check achievement unlocks
    const newAchievements = [...user.achievements];
    
    // First Quest
    if (!newAchievements.includes('first_quest')) {
      newAchievements.push('first_quest');
      addToast("ACHIEVEMENT UNLOCKED!", "First Quest - Completed your first quest!", "success", "🏆");
    }

    // Code Warrior (10 Quests)
    if (newCompleted.length >= 10 && !newAchievements.includes('code_warrior')) {
      newAchievements.push('code_warrior');
      addToast("ACHIEVEMENT UNLOCKED!", "Code Warrior - 10 Quests Completed!", "success", "💻");
    }

    // Boss Destroyer
    if (quest.isBoss && !newAchievements.includes('boss_destroyer')) {
      newAchievements.push('boss_destroyer');
      addToast("ACHIEVEMENT UNLOCKED!", "Boss Destroyer - Defeated the Java Overlord!", "success", "👑");
    }

    // Java Master (all 16 quests)
    if (newCompleted.length >= 16 && !newAchievements.includes('java_master')) {
      newAchievements.push('java_master');
      addToast("ACHIEVEMENT UNLOCKED!", "Java Master - Java World Cleared!", "success", "🌟");
    }

    setUser(prev => ({
      ...prev,
      xp: newXP,
      coins: newCoins,
      level: newLevel,
      completedQuests: newCompleted,
      achievements: newAchievements
    }));

    if (leveledUp) {
      sounds.playLevelUp();
      setLevelUpModal({ oldLevel: prevLevel, newLevel });
    } else {
      sounds.playSuccess();
    }

    return { alreadyCompleted: false, leveledUp, oldLevel: prevLevel, newLevel };
  };

  const login = (username, password) => {
    const handle = username ? username.trim() : 'CODEWARRIOR';
    
    // Check if logging in as DEFAULT demo user or creating fresh player
    const newUserState = handle.toUpperCase() === 'CODEWARRIOR'
      ? { ...DEFAULT_USER, username: handle }
      : {
          username: handle,
          email: `${handle.toLowerCase()}@codequest.dev`,
          level: 1,
          xp: 0,
          coins: 100,
          streak: 1,
          completedQuests: [],
          achievements: [],
          avatar: '⚔️',
          joinedDate: new Date().toISOString().split('T')[0]
        };

    setUser(newUserState);
    saveStoredUser(newUserState);
    addToast("WELCOME BACK", `Logged in as ${handle}`, 'success', '🎮');
    sounds.playClick();
  };

  const signup = (username, email) => {
    const handle = username ? username.trim() : 'HERO';
    const newPlayer = {
      username: handle,
      email: email || `${handle.toLowerCase()}@codequest.dev`,
      level: 1,
      xp: 0,
      coins: 100,
      streak: 1,
      completedQuests: [],
      achievements: [],
      avatar: '⚔️',
      joinedDate: new Date().toISOString().split('T')[0]
    };

    setUser(newPlayer);
    saveStoredUser(newPlayer);
    addToast("CHARACTER CREATED", `Welcome to CodeQuest, ${handle}!`, 'success', '⚔️');
    sounds.playLevelUp();
  };

  const logout = () => {
    clearAllCodeQuestData();
    setUser(null);
    setLevelUpModal(null);
    addToast("LOGGED OUT", "Session ended & data reset.", 'info', '👋');
    sounds.playClick();
  };

  return (
    <GameContext.Provider value={{
      user,
      isAuthenticated,
      settings,
      toasts,
      levelUpModal,
      setLevelUpModal,
      handleQuestCompletion,
      login,
      signup,
      logout,
      toggleSound,
      toggleCRT,
      addToast,
      removeToast
    }}>
      {children}
    </GameContext.Provider>
  );
};

export const useGame = () => useContext(GameContext);
