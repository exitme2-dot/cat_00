import React from 'react';
import { wobbly, wobblyMd, wobblySm } from './HandDrawnButton';

interface CardProps {
  children: React.ReactNode;
  variant?: 'white' | 'yellow' | 'muted';
  decoration?: 'tape' | 'thumbtack' | 'none';
  className?: string;
  rotation?: number;
  wobblySize?: 'sm' | 'md' | 'lg';
}

export const HandDrawnCard: React.FC<CardProps> = ({ 
  children, 
  variant = 'white', 
  decoration = 'none', 
  className = '', 
  rotation = 0,
  wobblySize = 'md'
}) => {
  const variants = {
    white: "bg-white border-[3px] border-pencil-black shadow-hard",
    yellow: "bg-postit-yellow border-[4px] border-pencil-black shadow-hard-lg",
    muted: "bg-paper-muted border-[3px] border-pencil-black shadow-hard"
  };

  const borderRadius = wobblySize === 'lg' ? wobbly : (wobblySize === 'md' ? wobblyMd : wobblySm);

  return (
    <div 
      className={`relative p-6 ${variants[variant]} ${className}`}
      style={{ borderRadius, transform: `rotate(${rotation}deg)` }}
    >
      {decoration === 'tape' && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-16 h-8 bg-pencil-black/10 rotate-2 z-10 border border-pencil-black/20"></div>
      )}
      {decoration === 'thumbtack' && (
        <div className="absolute top-6 left-1/2 -translate-x-1/2 w-8 h-8 bg-marker-red rounded-full shadow-hard-sm z-20"></div>
      )}
      {children}
    </div>
  );
};
