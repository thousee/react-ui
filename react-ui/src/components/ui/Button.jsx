import React from 'react';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyles = 'inline-flex items-center justify-center px-4 py-2 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 cursor-pointer';
  
  const variants = {
    primary: 'bg-primary text-white hover:bg-[#4338CA] focus:ring-primary',
    secondary: 'bg-secondary text-white hover:bg-[#1A1842] focus:ring-secondary text-sm',
    ghost: 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus:ring-slate-300',
    outline: 'border border-slate-200 text-slate-700 hover:bg-slate-50 focus:ring-slate-300',
    plain: 'text-slate-500 hover:text-slate-900',
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
