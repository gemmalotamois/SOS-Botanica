import { ArrowLeft, History, Info, AlertTriangle, CheckSquare, Droplets, Thermometer, Layers, CheckCircle } from 'lucide-react';
import { useState } from 'react';

export default function SpecimenProfile({ onBack, onViewArchive }: { onBack: () => void, onViewArchive: () => void }) {
  const [tasks, setTasks] = useState([
    { id: 1, type: 'urgent', text: 'Apply liquid fertilizer (diluted 50%)', subtext: 'Nutrient protocol schedule triggered', completed: false },
    { id: 2, type: 'critical', text: 'Inspect for suspected Thrips on lower leaves', subtext: 'Visual anomaly detected in last scan', completed: false },
    { id: 3, type: 'routine', text: 'Rotate pot 90 degrees clockwise', subtext: 'Ensure even phototropism', completed: false },
    { id: 4, type: 'routine', text: 'Clean broad leaves with damp microfiber', subtext: 'Maximize photosynthetic efficiency', completed: false },
  ]);

  const toggleTask = (id: number) => {
    setTasks(tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  return (
    <div className="flex flex-col min-h-screen bg-background-light w-full">
      <header className="h-20 border-b border-border bg-[#050505] flex items-center px-10 sticky top-0 z-50 shrink-0">
        <button onClick={onBack} className="flex items-center gap-2 text-white hover:text-emerald-500 transition-colors group">
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span className="text-xs font-bold tracking-widest uppercase">Return to Index</span>
        </button>
        <div className="ml-auto text-[10px] uppercase font-bold tracking-widest text-muted">
          SESSION_ID: 9482.AX.01
        </div>
      </header>
      
      <main className="flex-1 p-6 h-[calc(100vh-4rem)] overflow-hidden flex flex-col md:flex-row gap-6 max-w-[1600px] mx-auto w-full">
        <aside className="w-full md:w-1/4 md:min-w-[300px] flex flex-col bg-surface border border-border rounded-2xl h-full overflow-y-auto">
          <div className="p-6 flex flex-col gap-6 flex-1">
            <div className="w-full aspect-[4/5] relative rounded-2xl overflow-hidden group border border-neutral-800">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZEff0apz3ZtTOCLyzVTEVo7KQQfqckLDJw65ZdoaBaEfVaitO4DX5uWH0rsuyPW4TVxYTVldxUL4VgsZEmuYJ1zXk6h2q71Nk46Nl8cKz8IcnYaSmpSePMZiGepUyDiWmu9OgShwPqG_JiKNXG49OIh03444E_H6rQg43S_y4VbESjv5cNFw9cerQ6p1nr-SvFo4xWJaamg7R0gB_adFKB1rk0Bc5JxWUs6e56Zj0D1CKaJXvzwvuIyBMjpzZegYmJNDflVz-j5I" 
                alt="Specimen" 
                className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-500 ease-in-out" 
              />
              <div className="absolute top-4 left-4 px-2 py-1 text-[10px] font-medium tracking-widest uppercase rounded flex items-center gap-1.5 glass text-white">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full inline-block animate-pulse"></span>
                Status: Optimal
              </div>
            </div>
            
            <div>
              <h1 className="text-2xl font-light text-white tracking-wide mb-1">Monstera Deliciosa</h1>
              <p className="text-emerald-500 text-sm mb-6">Swiss Cheese Plant</p>
              <div className="flex flex-col gap-3 border-t border-neutral-900 pt-6">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-muted">Specimen ID</span>
                  <span className="text-white">MNST-042</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-muted">Acquired</span>
                  <span className="text-white">2023-04-12</span>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-muted">Location</span>
                  <span className="text-white">Sector 4, Bay B</span>
                </div>
              </div>
            </div>
            
            <div className="mt-auto pt-6">
              <button 
                onClick={onViewArchive}
                className="w-full py-3 bg-neutral-900 border border-neutral-800 text-white text-xs font-bold uppercase tracking-widest rounded-lg hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2">
                <History size={16} />
                View Visual Archive
              </button>
            </div>
          </div>
        </aside>

        <section className="w-full md:w-[40%] flex flex-col bg-surface rounded-2xl border border-neutral-800 h-full overflow-hidden flex-shrink-0">
          <div className="p-6 border-b border-neutral-800 bg-[#0f0f0f] flex justify-between items-center">
            <h2 className="text-sm font-medium uppercase tracking-widest text-white">Care Protocol</h2>
            <span className="text-[10px] font-bold text-emerald-500 uppercase flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              {tasks.filter(t => !t.completed).length} Pending
            </span>
          </div>
          
          <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-2 bg-[#0f0f0f]">
            <div className="text-[10px] uppercase tracking-widest text-muted font-bold mb-2">Urgent</div>
            
            {tasks.filter(t => t.type !== 'routine').map(task => (
              <label key={task.id} className={`flex items-center gap-4 p-4 rounded-xl cursor-pointer group transition-colors mt-2 border
                ${task.type === 'critical' ? 'border-amber-500/30 bg-amber-500/5 hover:bg-amber-500/10' : 'border-neutral-800 bg-neutral-900 hover:bg-neutral-800'}
              `}>
                <input 
                  type="checkbox" 
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                  className={`appearance-none w-5 h-5 rounded border bg-transparent cursor-pointer relative shrink-0 flex items-center justify-center transition-colors
                    ${task.completed ? 'bg-emerald-500 border-emerald-500' : (task.type === 'critical' ? 'border-amber-500' : 'border-neutral-700')}
                  `}
                />
                <div className="flex-1">
                  <span className={`block text-sm transition-all duration-300
                    ${task.completed ? 'line-through text-muted' : (task.type === 'critical' ? 'text-amber-500 font-medium' : 'text-white')}
                  `}>{task.text}</span>
                  <span className={`text-[10px] ${task.type === 'critical' && !task.completed ? 'text-amber-500/80' : 'text-muted'}`}>{task.subtext}</span>
                </div>
                {task.type === 'critical' ? (
                  <AlertTriangle className="text-amber-500 w-4 h-4 ml-auto shrink-0" />
                ) : (
                  <Info className="text-muted opacity-0 group-hover:opacity-100 transition-opacity w-4 h-4 ml-auto shrink-0" />
                )}
              </label>
            ))}

            <div className="text-[10px] uppercase tracking-widest text-muted font-bold mb-2 mt-6">Routine</div>
            
            {tasks.filter(t => t.type === 'routine').map(task => (
              <label key={task.id} className="flex items-center gap-4 p-4 rounded-xl border border-neutral-800 bg-neutral-900 hover:bg-neutral-800 transition-colors cursor-pointer group mt-2">
                <input 
                  type="checkbox" 
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                  className={`appearance-none w-5 h-5 rounded border bg-transparent cursor-pointer relative shrink-0 flex items-center justify-center transition-colors
                    ${task.completed ? 'bg-emerald-500 border-emerald-500' : 'border-neutral-700'}
                  `}
                />
                <div className="flex-1">
                  <span className={`block text-sm transition-all duration-300
                    ${task.completed ? 'line-through text-muted' : 'text-white'}
                  `}>{task.text}</span>
                  <span className="text-[10px] text-muted">{task.subtext}</span>
                </div>
              </label>
            ))}

            <div className="mt-8 pt-4">
              <div className="text-[10px] uppercase tracking-widest text-muted font-bold mb-3 flex items-center gap-2">
                <CheckSquare className="w-4 h-4" />
                Recently Completed Log
              </div>
              <div className="flex items-center gap-4 p-4 rounded-xl border border-neutral-800 bg-[#080808]">
                <CheckCircle className="text-emerald-500 w-4 h-4 shrink-0" />
                <div className="flex-1">
                  <span className="text-xs text-muted/70 line-through block">Deep water saturation (bottom watered)</span>
                </div>
                <span className="text-[10px] text-muted">08:42 AM</span>
              </div>
            </div>
          </div>
          
          <div className="p-6 border-t border-neutral-800 bg-[#0f0f0f]">
            <button className="w-full py-3 bg-white text-black text-xs font-bold uppercase tracking-widest rounded-lg hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2">
              Add Custom Task
            </button>
          </div>
        </section>

        <section className="flex-1 flex flex-col bg-surface border border-neutral-800 rounded-2xl h-full overflow-y-auto w-full md:w-auto">
          <div className="p-6 border-b border-neutral-800 bg-[#0f0f0f] flex justify-between items-center sticky top-0 z-10">
            <h2 className="text-sm font-medium uppercase tracking-widest text-white">Environmental Telemetry</h2>
            <div className="flex items-center gap-1 text-emerald-500">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-[10px] font-bold tracking-widest uppercase">Live Sync</span>
            </div>
          </div>
          <div className="p-6 flex flex-col gap-8 bg-[#0f0f0f]">
            
            <div>
              <h3 className="text-xs uppercase tracking-widest text-white mb-4 flex items-center gap-2">
                <Droplets className="w-4 h-4 text-emerald-500" />
                Hydration Metrics
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-xl border border-neutral-800 bg-neutral-900">
                  <div className="text-[10px] font-bold text-muted uppercase mb-1">Current Moisture</div>
                  <div className="text-2xl font-light text-white">42<span className="text-sm text-muted">%</span></div>
                  <div className="w-full bg-neutral-800 h-1 mt-3 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full w-[42%]"></div>
                  </div>
                </div>
                <div className="p-4 rounded-xl border border-neutral-800 bg-neutral-900">
                  <div className="text-[10px] font-bold text-muted uppercase mb-1">Days Since Watered</div>
                  <div className="text-2xl font-light text-white">8</div>
                  <div className="text-[10px] font-bold tracking-widest text-emerald-500 mt-2 uppercase">Target: 10-14 days</div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-widest text-white mb-4 flex items-center gap-2">
                <Thermometer className="w-4 h-4 text-emerald-500" />
                Atmospheric Data
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 rounded-xl border border-neutral-800 bg-neutral-900">
                  <span className="text-xs text-muted">Ambient Temp</span>
                  <span className="text-sm text-white">22.4°C</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-xl border border-neutral-800 bg-neutral-900">
                  <span className="text-xs text-muted">Relative Humidity</span>
                  <span className="text-sm text-white">65% <span className="text-emerald-500 text-[10px] ml-1 uppercase tracking-widest">Optimal</span></span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-xl border border-neutral-800 bg-neutral-900">
                  <span className="text-xs text-muted">Light Exposure (DLI)</span>
                  <span className="text-sm text-white">12 mol/m²/d</span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xs uppercase tracking-widest text-white mb-4 flex items-center gap-2">
                <Layers className="w-4 h-4 text-emerald-500" />
                Substrate Composition
              </h3>
              <div className="p-5 rounded-xl border border-neutral-800 bg-neutral-900">
                <div className="text-[10px] font-bold uppercase tracking-widest text-muted mb-4">Aroid Mix v2.1</div>
                <div className="flex gap-1 h-3 w-full mb-4 rounded-sm overflow-hidden">
                  <div className="bg-amber-700 w-[40%] h-full" title="Orchid Bark: 40%"></div>
                  <div className="bg-neutral-200 w-[30%] h-full" title="Perlite: 30%"></div>
                  <div className="bg-[#5C4033] w-[20%] h-full" title="Coco Coir: 20%"></div>
                  <div className="bg-neutral-700 w-[10%] h-full" title="Horticultural Charcoal: 10%"></div>
                </div>
                <div className="flex flex-wrap gap-x-4 gap-y-2">
                  <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-amber-700"></span><span className="text-[10px] text-muted uppercase tracking-widest font-bold">Bark 40%</span></div>
                  <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-neutral-200"></span><span className="text-[10px] text-muted uppercase tracking-widest font-bold">Perlite 30%</span></div>
                  <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-[#5C4033]"></span><span className="text-[10px] text-muted uppercase tracking-widest font-bold">Coir 20%</span></div>
                  <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-neutral-700"></span><span className="text-[10px] text-muted uppercase tracking-widest font-bold">Charcoal 10%</span></div>
                </div>
              </div>
            </div>

          </div>
        </section>
      </main>
    </div>
  );
}
