import React, { useState } from 'react';

const Alert = ({ 
  type = 'info', 
  title, 
  message, 
  dismissible = true, 
  className = '',
  icon 
}) => {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  const types = {
    success: 'bg-green-50 border-l-4 border-green-500 text-green-800',
    error: 'bg-red-50 border-l-4 border-red-500 text-red-800',
    warning: 'bg-yellow-50 border-l-4 border-yellow-500 text-yellow-800',
    info: 'bg-blue-50 border-l-4 border-blue-500 text-blue-800',
  };

  const icons = {
    success: '✓',
    error: '✕',
    warning: '!',
    info: 'ℹ',
  };

  return (
    <div className={`rounded-lg p-4 ${types[type]} ${className}`}>
      <div className="flex items-start gap-3">
        <span className="text-xl font-bold">{icon || icons[type]}</span>
        <div className="flex-1">
          {title && <h4 className="font-semibold mb-1">{title}</h4>}
          {message && <p className="text-sm">{message}</p>}
        </div>
        {dismissible && (
          <button
            onClick={() => setIsVisible(false)}
            className="text-lg font-bold opacity-75 hover:opacity-100 transition-opacity"
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
};

export default Alert;
