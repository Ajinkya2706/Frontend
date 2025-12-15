import React from 'react';

export const Card = ({ 
  children, 
  className = '', 
  hover = false, 
  darkMode = false,
  ...props 
}) => {
  const baseClasses = `rounded-2xl transition-all duration-300 ${
    darkMode ? 'bg-gray-800' : 'bg-white'
  }`;
  
  const hoverClasses = hover 
    ? 'hover:scale-105 hover:shadow-2xl' 
    : '';

  return (
    <div className={`${baseClasses} ${hoverClasses} ${className}`} {...props}>
      {children}
    </div>
  );
};
