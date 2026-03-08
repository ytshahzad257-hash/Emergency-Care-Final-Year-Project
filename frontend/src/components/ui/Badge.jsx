import React from 'react';

const Badge = ({ children, variant = 'primary', size = 'md', icon, className = '' }) => {
  const variants = {
    primary: 'bg-primary-100 text-primary-700',
    secondary: 'bg-secondary-100 text-secondary-700',
    success: 'bg-green-100 text-green-700',
    warning: 'bg-yellow-100 text-yellow-700',
    danger: 'bg-red-100 text-red-700',
    info: 'bg-blue-100 text-blue-700',
    dark: 'bg-dark-200 text-dark-700',
  };

  const sizes = {
    sm: 'px-2 py-1 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-2 text-base',
  };

  const combinedClasses = `inline-flex items-center gap-2 rounded-full font-medium whitespace-nowrap ${variants[variant]} ${sizes[size]} ${className}`;

  return (
    <span className={combinedClasses}>
      {icon && <span>{icon}</span>}
      {children}
    </span>
  );
};

export default Badge;
