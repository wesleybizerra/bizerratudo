import React from 'react';

interface ProgressBarProps {
  value: number;
  max: number;
  label?: string;
  animated?: boolean;
  striped?: boolean;
  variant?: string;
  size?: string;
  className?: string;
}

export const ProgressBar = ({
  value,
  max,
  label = 'Processando',
  animated = false,
  striped = false,
  variant = 'primary',
  size = 'md',
}: ProgressBarProps) => {
  const progressPercentage = (value / max) * 100;

  return (
    <div className={`w-full h-4 rounded-full overflow-hidden transition-all duration-300 ${animated ? 'animate-spin' : ''} ${striped ? 'stripes' : ''} ${size}- ${variant}-${variant === 'primary' ? 'bg-primary-500' : variant === 'success' ? 'bg-green-500' : variant === 'success' ? 'bg-green-500' : variant === 'warning' ? 'bg-yellow-500' : 'bg-red-500'}: ${size}-${size === 'sm' ? 'h-3' : size === 'md' ? 'h-5' : 'h-8'}`}>
      <div
        className="h-full bg-white rounded-full"
        style={{
          width: `${progressPercentage}%`
        }}
        aria-valuenow={value}
        aria-valuemax={max}
        aria-valuemin={0}
        aria-valuetext={`${value} / ${max}`}
      />
    </div>
  );
};

export default ProgressBar;