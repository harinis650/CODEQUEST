const LEVEL_THRESHOLDS = [
  0,     // Lv 1
  100,   // Lv 2
  250,   // Lv 3
  450,   // Lv 4
  700,   // Lv 5
  1000,  // Lv 6
  1400,  // Lv 7
  1900,  // Lv 8
  2500,  // Lv 9
  3200,  // Lv 10
  4000,  // Lv 11
  5000,  // Lv 12
  6200,  // Lv 13
  7600,  // Lv 14
  9200,  // Lv 15
  11000  // Lv 16
];

export const calculateLevel = (totalXP) => {
  let level = 1;
  for (let i = 0; i < LEVEL_THRESHOLDS.length; i++) {
    if (totalXP >= LEVEL_THRESHOLDS[i]) {
      level = i + 1;
    } else {
      break;
    }
  }
  return Math.min(level, 16);
};

export const getXPForNextLevel = (currentLevel) => {
  if (currentLevel >= LEVEL_THRESHOLDS.length) {
    return LEVEL_THRESHOLDS[LEVEL_THRESHOLDS.length - 1];
  }
  return LEVEL_THRESHOLDS[currentLevel]; // Next level threshold
};

export const getXPForCurrentLevel = (currentLevel) => {
  if (currentLevel <= 1) return 0;
  return LEVEL_THRESHOLDS[currentLevel - 1];
};

export const calculateXPProgress = (totalXP) => {
  const currentLevel = calculateLevel(totalXP);
  const currentLevelXP = getXPForCurrentLevel(currentLevel);
  const nextLevelXP = getXPForNextLevel(currentLevel);
  
  const xpInCurrentLevel = totalXP - currentLevelXP;
  const xpRequiredForNextLevel = nextLevelXP - currentLevelXP;
  
  if (xpRequiredForNextLevel <= 0) return 100;
  
  const percentage = Math.min(Math.floor((xpInCurrentLevel / xpRequiredForNextLevel) * 100), 100);
  return {
    percentage,
    xpInCurrentLevel,
    xpRequiredForNextLevel,
    currentLevel,
    nextLevelXP
  };
};
