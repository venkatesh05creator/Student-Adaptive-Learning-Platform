import React from 'react';

const GlowButton = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  onClick,
  type = 'button',
  disabled = false,
  fullWidth = false
}) => {
  const base = "font-medium rounded-xl transition-all duration-300 flex items-center justify-center gap-2";
  const widthClass = fullWidth ? "w-full" : "";
  const disabledClass = disabled ? "opacity-50 cursor-not-allowed grayscale" : "cursor-pointer hover:-translate-y-0.5";
  
  const variants = {
    primary: "bg-gradient-to-r from-indigo-500 to-blue-500 text-white shadow-md hover:shadow-lg hover:shadow-indigo-500/20 px-6 py-3 font-semibold",
    secondary: "bg-white border border-slate-200 text-slate-700 shadow-sm hover:border-indigo-500 hover:text-indigo-600 px-6 py-3 font-semibold",
    danger: "bg-white border border-red-100 text-red-500 hover:bg-red-50 hover:border-red-200 px-6 py-3 font-semibold",
    ghost: "bg-transparent text-slate-500 hover:text-indigo-600 hover:bg-indigo-50 px-4 py-2 font-semibold"
  };

  return (
    <button
      type={type}
      onClick={disabled ? undefined : onClick}
      disabled={disabled}
      className={`${base} ${variants[variant]} ${widthClass} ${disabledClass} ${className}`}
    >
      {children}
    </button>
  );
};

export default GlowButton;
