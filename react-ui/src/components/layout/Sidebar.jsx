import React from 'react';
import { 
  Users, Bot, LayoutGrid, Send, Cpu, 
  ListMusic, Zap, Briefcase, PlayCircle, 
  Shield, BookOpen, Key, Building2, 
  Globe 
} from 'lucide-react';

const SidebarItem = ({ icon: Icon, label, active, badge }) => (
  <div className={`
    flex items-center justify-between px-4 py-2.5 cursor-pointer transition-all duration-200 rounded-lg mx-2
    ${active ? 'sidebar-item-active text-primary' : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'}
  `}>
    <div className="flex items-center gap-3">
      <Icon size={18} strokeWidth={active ? 2.5 : 2} />
      <span className={`text-sm ${active ? 'font-semibold' : 'font-medium'}`}>{label}</span>
    </div>
    {badge && (
      <span className="bg-slate-100 text-slate-500 text-[10px] px-1.5 py-0.5 rounded font-bold">
        {badge}
      </span>
    )}
  </div>
);

const SidebarGroup = ({ title, children }) => (
  <div className="mb-6">
    <h4 className="px-6 mb-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
      {title}
    </h4>
    <div className="space-y-0.5">
      {children}
    </div>
  </div>
);

const Sidebar = () => {
  return (
    <aside className="w-64 h-full bg-white border-r border-slate-100 flex flex-col pt-4">
      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto">
        <SidebarGroup title="My Projects">
          <SidebarItem icon={Users} label="Agents" />
          <SidebarItem icon={Bot} label="AI Models" />
          <SidebarItem icon={LayoutGrid} label="Library" />
        </SidebarGroup>

        <SidebarGroup title="Orchestrator">
          <SidebarItem icon={Send} label="Published" />
          <SidebarItem icon={Cpu} label="Machines" />
          <SidebarItem icon={ListMusic} label="Queues" />
          <SidebarItem icon={Zap} label="Triggers" />
          <SidebarItem icon={Briefcase} label="Jobs" />
          <SidebarItem icon={PlayCircle} label="Executions" />
          <SidebarItem icon={Shield} label="Vault" />
          <SidebarItem icon={BookOpen} label="Knowledge Base" active />
          <SidebarItem icon={Key} label="Key Store" />
        </SidebarGroup>

        <SidebarGroup title="Admin">
          <SidebarItem icon={Building2} label="Tenant" />
          <SidebarItem icon={Globe} label="Integrations" />
        </SidebarGroup>
      </nav>
    </aside>
  );
};

export default Sidebar;
