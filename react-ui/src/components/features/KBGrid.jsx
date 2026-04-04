import React from 'react';
import KBCard from './KBCard';
import Button from '../ui/Button';
import { 
  ChevronLeft, 
  ChevronRight, 
  ChevronsLeft, 
  ChevronsRight, 
  Plus, 
  Search 
} from 'lucide-react';

const KBGrid = ({ onCreateClick }) => {
  const cards = Array(6).fill({
    title: 'Test',
    description: 'Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry\'s standard dummy text ever since the 1500s.',
    date: '14/07/2025'
  });

  return (
    <div className="flex flex-col h-full">
      {/* Search and Action Bar */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold text-slate-800 tracking-tight">
          Knowledge Base (6)
        </h1>
        <div className="flex items-center gap-4">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Search size={16} />
            </div>
            <input
              type="text"
              className="pl-9 pr-4 py-2 border border-slate-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all outline-none w-64"
              placeholder="Search in Knowledge Base"
            />
          </div>
          <Button onClick={onCreateClick} className="gap-2 shadow-sm shadow-primary/25">
            <Plus size={18} />
            Create New
          </Button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 flex-1 auto-rows-min">
        {cards.map((card, index) => (
          <KBCard key={index} {...card} />
        ))}
      </div>

      {/* Pagination */}
      <div className="mt-12 flex items-center justify-between py-6 border-t border-slate-100">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-600">
          6 rows
        </div>
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-3">
            <span className="text-sm font-semibold text-slate-500">Rows per page</span>
            <select className="text-sm font-bold text-slate-700 bg-white border border-slate-200 rounded-lg px-2 py-1 outline-none ring-primary/10 focus:ring-2">
              <option>10</option>
              <option>20</option>
              <option>50</option>
            </select>
          </div>
          
          <div className="flex items-center gap-4">
            <span className="text-sm font-semibold text-slate-600">page 1 of 1</span>
            <div className="flex gap-1.5">
              <button className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-400 transition-colors cursor-not-allowed">
                <ChevronsLeft size={16} />
              </button>
              <button className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-400 transition-colors cursor-not-allowed">
                <ChevronLeft size={16} />
              </button>
              <button className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-400 transition-colors cursor-not-allowed">
                <ChevronRight size={16} />
              </button>
              <button className="p-2 border border-slate-200 rounded-lg hover:bg-slate-50 text-slate-400 transition-colors cursor-not-allowed">
                <ChevronsRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KBGrid;
