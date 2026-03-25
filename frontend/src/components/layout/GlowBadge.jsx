import React from 'react';

const GlowBadge = ({ type = 'success', children, icon, className = '' }) => {
  const types = {
    success: "bg-emerald-50 text-emerald-600 border border-emerald-100",
    warn: "bg-amber-50 text-amber-600 border border-amber-100",
    danger: "bg-red-50 text-red-600 border border-red-100",
    info: "bg-blue-50 text-blue-600 border border-blue-100",
    primary: "bg-indigo-50 text-indigo-600 border border-indigo-100"
  };

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${types[type]} ${className}`}>
      {icon && <span>{icon}</span>}
      {children}
    </span>
  );
};

export default GlowBadge;
