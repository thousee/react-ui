import React from 'react';
import { X } from 'lucide-react';

const Drawer = ({ isOpen, onClose, title, subtitle, children, footer, className = '' }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px] animate-fade-in" 
        onClick={onClose}
      />
      
      <div className={`
        relative bg-white h-full w-full max-w-lg shadow-[0_0_50px_-12px_rgba(0,0,0,0.25)] flex flex-col
        animate-drawer-in ${className}
      `}>
        {/* Header */}
        <div className="flex items-start justify-between p-8 border-b border-slate-100">
          <div className="space-y-1.5 transition-all">
            <h3 className="text-2xl font-bold text-slate-900 tracking-tight">
              {title}
            </h3>
            {subtitle && (
              <p className="text-sm text-slate-500 max-w-sm leading-relaxed">
                {subtitle}
              </p>
            )}
          </div>
          <button 
            onClick={onClose}
            className="text-slate-400 hover:text-slate-900 transition-all p-2 rounded-xl hover:bg-slate-50 mt-[-4px] mr-[-4px]"
          >
            <X size={24} strokeWidth={2.5} />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-8 custom-scrollbar">
          <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 delay-150 fill-mode-both">
            {children}
          </div>
        </div>

        {/* Footer */}
        {footer && (
          <div className="p-8 bg-white border-t border-slate-100 mt-auto shadow-[0_-10px_20px_-5px_rgba(0,0,0,0.03)]">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
};

export default Drawer;
