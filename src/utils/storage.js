const KEYS = {
  USER: 'codequest_user',
  PROGRESS: 'codequest_progress',
  QUESTS: 'codequest_quests',
  STREAK: 'codequest_streak',
  DAILY: 'codequest_daily_challenge',
  SETTINGS: 'codequest_settings',
  AUTH: 'codequest_auth'
};

export const DEFAULT_USER = {
  username: 'CODEWARRIOR',
  email: 'codewarrior@codequest.dev',
  level: 7,
  xp: 720,
  coins: 420,
  streak: 7,
  completedQuests: [1, 2, 3, 4, 5, 6, 7],
  achievements: ['first_quest', 'loop_slayer'],
  avatar: '⚔️',
  joinedDate: '2026-01-15'
};

export const getStoredUser = () => {
  try {
    const isAuth = localStorage.getItem(KEYS.AUTH);
    const data = localStorage.getItem(KEYS.USER);

    // If explicitly logged out or auth cleared
    if (isAuth === 'false') {
      return null;
    }

    if (data) {
      return JSON.parse(data);
    }

    // Default initialization for initial session if auth not set to false
    if (isAuth === null) {
      localStorage.setItem(KEYS.USER, JSON.stringify(DEFAULT_USER));
      localStorage.setItem(KEYS.AUTH, 'true');
      return DEFAULT_USER;
    }

    return null;
  } catch (e) {
    return null;
  }
};

export const saveStoredUser = (user) => {
  try {
    if (user) {
      localStorage.setItem(KEYS.USER, JSON.stringify(user));
      localStorage.setItem(KEYS.AUTH, 'true');
    } else {
      localStorage.setItem(KEYS.AUTH, 'false');
      localStorage.removeItem(KEYS.USER);
    }
  } catch (e) {
    console.error("Failed to save user data", e);
  }
};

export const clearAllCodeQuestData = () => {
  try {
    const keysToRemove = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith('codequest_')) {
        keysToRemove.push(key);
      }
    }
    keysToRemove.forEach(key => localStorage.removeItem(key));
    localStorage.setItem(KEYS.AUTH, 'false');
  } catch (e) {
    console.error("Failed to clear CodeQuest localStorage data", e);
  }
};

export const getStoredSettings = () => {
  try {
    const data = localStorage.getItem(KEYS.SETTINGS);
    return data ? JSON.parse(data) : { soundEnabled: true, crtEnabled: true };
  } catch (e) {
    return { soundEnabled: true, crtEnabled: true };
  }
};

export const saveStoredSettings = (settings) => {
  try {
    localStorage.setItem(KEYS.SETTINGS, JSON.stringify(settings));
  } catch (e) {
    console.error("Failed to save settings", e);
  }
};
