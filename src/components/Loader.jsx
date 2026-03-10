import React from 'react';

export function Loader({ size = 'medium' }) {
  const sizeClasses = {
    small: 'h-5 w-5',
    medium: 'h-8 w-8',
    large: 'h-12 w-12',
  };

  return (
    <div className={`animate-spin rounded-full border-4 border-secondary border-t-transparent ${sizeClasses[size]}`} />
  );
}