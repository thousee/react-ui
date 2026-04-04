import React from 'react';
import { MoreVertical, Calendar } from 'lucide-react';

const KBCard = ({ title, description, date }) => {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow cursor-pointer group flex flex-col h-full ring-primary/5 hover:ring-2">
      <div className="flex items-start justify-between mb-4">
        <h3 className="text-lg font-bold text-slate-800 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <button className="text-slate-400 hover:text-slate-600 p-1 rounded-md hover:bg-slate-50">
          <MoreVertical size={18} />
        </button>
      </div>
      <p className="text-sm text-slate-500 leading-relaxed flex-1 mb-8">
        {description}
      </p>
      <div className="pt-4 border-t border-slate-100 flex items-center gap-2 text-slate-400">
        <Calendar size={14} strokeWidth={2.5} />
        <span className="text-xs font-semibold">Created On: {date}</span>
      </div>
    </div>
  );
};

export default KBCard;
