import React from 'react';
import { Search, Bell, ChevronDown, Globe } from 'lucide-react';

const Header = () => {
  return (
    <div className="">
      <header className="h-14 bg-secondary text-white flex items-center justify-between px-6 shadow-lg shadow-secondary/20">
        {/* Logo and Workspace Selector */}
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white">
              <Globe size={18} />
            </div>
            <span className="text-lg font-bold tracking-tight">Worcspace</span>
          </div>
          
          <div className="bg-white/10 hover:bg-white/15 border border-white/10 rounded-full px-4 py-1.5 flex items-center gap-2 cursor-pointer transition-colors">
            <span className="text-xs font-semibold">Worcspace 1</span>
            <ChevronDown size={14} className="text-white/60" />
          </div>
        </div>

        {/* Search Bar */}
        <div className="flex-1 max-w-xl px-8">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-white/40">
              <Search size={18} />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-12 py-2 bg-white/5 border border-white/10 rounded-xl text-sm transition-all focus:bg-white/10 focus:ring-1 focus:ring-white/20 outline-none placeholder:text-white/40"
              placeholder="Search..."
            />
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
              <span className="text-[10px] font-bold text-white/40 bg-white/5 border border-white/10 px-1.5 py-0.5 rounded shadow-sm">
                ⌘K
              </span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-white/10 rounded-full transition-colors text-white/80 hover:text-white">
            <Bell size={20} />
          </button>
          
          <div className="flex items-center gap-2 pl-2 cursor-pointer group">
            <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary-light text-xs font-bold ring-2 ring-white/5 group-hover:ring-white/10 transition-all">
              GK
            </div>
          </div>
        </div>
      </header>
    </div>
  );
};

export default Header;
