import React from 'react';
import { cn } from '../lib/utils';

export const Logo: React.FC<{ className?: string, variant?: 'light' | 'dark' }> = ({ className, variant = 'dark' }) => {
  const color = variant === 'dark' ? '#121212' : '#F5F5F3';
  
  return (
    <svg 
      viewBox="0 0 400 400" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={className}
    >
      {/* Outer Hexagon/C Shape */}
      <path 
        d="M300 100L200 42.265L100 100V215.47L200 273.205L300 215.47" 
        stroke={color} 
        strokeWidth="24" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      <path 
        d="M300 150V215.47L200 273.205L100 215.47V100L200 42.265L300 100" 
        stroke={color} 
        strokeWidth="24" 
        strokeLinecap="round" 
        strokeLinejoin="round"
      />
      
      {/* The "C" opening */}
      <rect x="280" y="140" width="40" height="60" fill={variant === 'dark' ? '#F5F5F3' : '#121212'} />
      
      {/* Man in Hat Silhouette */}
      <g transform="translate(145, 110) scale(1.1)">
        {/* Hat */}
        <path d="M20 40C20 40 20 20 50 20C80 20 80 40 80 40" fill={color} />
        <rect x="10" y="40" width="80" height="8" rx="4" fill={color} />
        {/* Face/Head */}
        <path d="M30 48V65C30 75 40 85 50 85C60 85 70 75 70 65V48" fill={color} />
        {/* Suit/Shoulders */}
        <path d="M10 90C10 80 25 75 50 75C75 75 90 80 90 90V110H10V90Z" fill={color} />
        {/* Tie */}
        <path d="M46 75L50 95L54 75H46Z" fill={variant === 'dark' ? '#F5F5F3' : '#121212'} />
      </g>
      
      {/* Text "CARTEL" below if needed, but usually logo is just the icon */}
    </svg>
  );
};

export const LogoText: React.FC<{ className?: string, variant?: 'light' | 'dark' }> = ({ className, variant = 'dark' }) => {
  const color = variant === 'dark' ? 'text-charcoal' : 'text-warm-white';
  return (
    <span className={cn("font-display font-bold tracking-[0.2em] uppercase text-2xl", color, className)}>
      Cartel
    </span>
  );
};
