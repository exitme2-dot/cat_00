import React from 'react';

export const ScribbleArrow: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`opacity-40 ${className}`}>
    <svg width="100" height="60" viewBox="0 0 100 60" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
      <path d="M10 10C30 40 70 40 90 10" strokeDasharray="5 5" />
      <path d="M80 15L90 10L85 2" />
    </svg>
  </div>
);

export const ScribbleSquiggle: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`opacity-30 ${className}`}>
    <svg width="120" height="40" viewBox="0 0 120 40">
      <path d="M0 20C20 0 40 40 60 20C80 0 100 40 120 20" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeDasharray="8 8" />
    </svg>
  </div>
);

export const ScribbleCircle: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`opacity-20 ${className}`}>
    <svg width="100" height="100" viewBox="0 0 100 100">
      <path d="M50 10C70 10 90 30 90 50C90 70 70 90 50 90C30 90 10 70 10 50C10 30 30 10 50 10" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeDasharray="4 4" />
    </svg>
  </div>
);

export const ScribbleStar: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`opacity-20 ${className}`}>
    <svg width="100" height="100" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M50 10 L61 39 L92 39 L66 58 L76 87 L50 69 L24 87 L34 58 L8 39 L39 39 Z" strokeDasharray="6 6" />
    </svg>
  </div>
);
