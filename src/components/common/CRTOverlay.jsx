import React from 'react';
import { useGame } from '../../context/GameContext';

export const CRTOverlay = () => {
  const { settings } = useGame();
  if (!settings.crtEnabled) return null;

  return (
    <>
      <div className="crt-overlay" aria-hidden="true" />
      <div className="crt-vignette" aria-hidden="true" />
    </>
  );
};
