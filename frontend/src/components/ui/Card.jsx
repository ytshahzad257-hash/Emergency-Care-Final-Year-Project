import React from 'react';

const Card = ({ children, className = '', variant = 'default', hoverable = true, ...props }) => {
  const variants = {
    default: 'bg-white rounded-lg shadow-md hover:shadow-lg',
    elevated: 'bg-white rounded-lg shadow-lg hover:shadow-xl',
    bordered: 'bg-white rounded-lg border-2 border-dark-200 hover:border-primary-300',
    gradient: 'bg-gradient-to-br from-primary-50 to-secondary-50 rounded-lg shadow-md hover:shadow-lg',
  };

  const combinedClasses = `${variants[variant]} ${hoverable ? 'transition-all duration-300' : ''} p-6 ${className}`;

  return (
    <div className={combinedClasses} {...props}>
      {children}
    </div>
  );
};

export default Card;
