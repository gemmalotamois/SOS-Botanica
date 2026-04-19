import { LayoutGrid, Microscope, FileText, Images, Settings, Activity, FlaskConical } from 'lucide-react';

export default function Sidebar({ currentView, setCurrentView }: { currentView: string, setCurrentView: (v: string) => void }) {
  const navItems = [
    { id: 'index', label: 'Greenhouse Index', icon: LayoutGrid },
    { id: 'diagnostic', label: 'Diagnostic Terminal', icon: Microscope },
    { id: 'profile', label: 'Specimen Profile', icon: FileText },
    { id: 'archive', label: 'Visual Archive', icon: Images },
  ];

  return (
    <aside className="w-64 flex-shrink-0 bg-[#080808] border-r border-border flex flex-col h-full z-20 sticky top-0 px-6 py-6">
      <div className="flex items-center gap-3 mb-12">
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-neutral-700 to-neutral-400 flex items-center justify-center shrink-0">
          <FlaskConical className="text-white w-4 h-4" />
        </div>
        <div className="flex flex-col overflow-hidden">
          <span className="text-lg font-semibold tracking-tight text-white uppercase truncate">Botanical Lab</span>
        </div>
      </div>
      <nav className="flex-1 flex flex-col gap-3 overflow-y-auto">
        <div className="text-[10px] uppercase tracking-widest text-muted font-bold mb-2">Main Menu</div>
        {navItems.map(item => {
          const isActive = currentView === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id)}
              className={`flex items-center gap-3 text-sm transition-colors text-left
                ${isActive 
                  ? 'text-white font-medium' 
                  : 'text-muted hover:text-white'
                }`}
            >
              <div className={`w-4 h-4 rounded-sm border flex items-center justify-center shrink-0 ${isActive ? 'border-white opacity-20 bg-white' : 'border-neutral-700'}`}>
                {isActive && <Icon size={12} className="text-black" />}
              </div>
              {item.label}
            </button>
          )
        })}
      </nav>
      <div className="pt-8">
        <div className="text-[10px] uppercase tracking-widest text-muted font-bold mb-3">Preferences</div>
        <div className="flex items-center gap-3 text-muted hover:text-white cursor-pointer transition-colors mb-4 text-sm">
          <div className="w-4 h-4 rounded-sm border border-neutral-700 flex items-center justify-center shrink-0"></div>
          Settings
        </div>
      </div>
      <div className="mt-auto p-4 glass rounded-xl">
        <div className="text-xs text-muted mb-2">System Status</div>
        <div className="flex items-center gap-2 text-sm font-medium text-white mb-3">
          <Activity size={16} className="text-emerald-500" />
          Online
        </div>
        <div className="w-full bg-neutral-800 h-1 mt-3 rounded-full overflow-hidden">
          <div className="bg-emerald-500 h-full w-full"></div>
        </div>
      </div>
    </aside>
  );
}
