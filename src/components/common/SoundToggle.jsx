import React from 'react';
import { useGame } from '../../context/GameContext';
import { Volume2, VolumeX } from 'lucide-react';
import './SoundToggle.css';

export const SoundToggle = () => {
  const { settings, toggleSound } = useGame();

  return (
    <button
      onClick={toggleSound}
      className={`sound-toggle-btn ${settings.soundEnabled ? 'sound-on' : 'sound-off'}`}
      title={settings.soundEnabled ? 'Mute Sound Effects' : 'Enable Sound Effects'}
    >
      {settings.soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
    </button>
  );
};
