
import React from 'react';
import CoinIcon from './CoinIcon';

interface PriceDisplayProps {
  amount: number;
  size?: 'sm' | 'md' | 'lg';
  color?: string;
  bold?: boolean;
}

const PriceDisplay: React.FC<PriceDisplayProps> = ({ 
  amount, 
  size = 'md', 
  color = 'text-[#333333]',
  bold = true 
}) => {
  const [integerPart, fractionalPart] = amount.toFixed(2).split('.');

  const sizeClasses = {
    sm: { icon: 'w-3 h-3', integer: 'text-sm', fraction: 'text-xs' },
    md: { icon: 'w-4 h-4', integer: 'text-xl', fraction: 'text-sm' },
    lg: { icon: 'w-5 h-5', integer: 'text-2xl', fraction: 'text-base' }
  };

  const currentSize = sizeClasses[size];

  return (
    <div className={`flex items-baseline gap-1 ${color} ${bold ? 'font-bold' : 'font-medium'}`}>
      <CoinIcon className={`${currentSize.icon} translate-y-[1px]`} />
      <span className={currentSize.integer}>{integerPart}</span>
      <span className={currentSize.fraction}>.{fractionalPart}</span>
    </div>
  );
};

export default PriceDisplay;
