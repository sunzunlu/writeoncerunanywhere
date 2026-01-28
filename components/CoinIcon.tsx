
import React from 'react';

const CoinIcon: React.FC<{ className?: string }> = ({ className = "w-4 h-4" }) => {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={className}
    >
      <ellipse cx="12" cy="12" rx="10" ry="10" fill="#FFB800" />
      <path 
        d="M16 12C16 14.7614 14.2091 17 12 17C9.79086 17 8 14.7614 8 12C8 9.23858 9.79086 7 12 7C14.2091 7 16 9.23858 16 12Z" 
        fill="white" 
        fillOpacity="0.3"
      />
    </svg>
  );
};

export default CoinIcon;
