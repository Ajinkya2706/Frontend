import React from 'react';

export const Badge = ({ 
  children, 
  variant = 'default', 
  icon: Icon,
  className = '',
  ...props 
}) => {
  const baseClasses = 'inline-flex items-center space-x-2 px-4 py-2 rounded-full font-medium text-sm';
  
  const variants = {
    default: 'bg-gray-100 text-gray-800',
    success: 'bg-white/90 backdrop-blur-sm text-green-700 border border-green-500/20',
    warning: 'bg-yellow-500/10 text-yellow-700 border border-yellow-500/20',
    primary: 'bg-orange-500/10 text-orange-700 border border-orange-500/20',
  };

  return (
    <span className={`${baseClasses} ${variants[variant]} ${className}`} {...props}>
      {Icon && <Icon className="w-4 h-4" />}
      <span>{children}</span>
    </span>
  );
};
