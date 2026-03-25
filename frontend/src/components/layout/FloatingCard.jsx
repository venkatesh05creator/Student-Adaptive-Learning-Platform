import React from 'react';

const FloatingCard = ({ children, className = '', delay = 0, hover = false, onClick }) => {
  const style = { animationDelay: `${delay * 0.1}s` };

  return (
    <div 
      className={`
        bg-white border border-slate-100 rounded-3xl 
        shadow-[0_4px_20px_rgba(0,0,0,0.03)]
        fade-in
        ${hover ? 'hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(99,102,241,0.08)] transition-all duration-300' : ''}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
      style={style}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export default FloatingCard;
