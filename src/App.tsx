import { useState } from 'react';
import Sidebar from './components/Sidebar';
import GreenhouseIndex from './components/GreenhouseIndex';
import DiagnosticTerminal from './components/DiagnosticTerminal';
import SpecimenProfile from './components/SpecimenProfile';
import VisualArchive from './components/VisualArchive';

export default function App() {
  const [currentView, setCurrentView] = useState('index');

  // Some views are completely fullscreen or have independent layouts
  if (currentView === 'diagnostic') {
    return <DiagnosticTerminal onBack={() => setCurrentView('index')} />;
  }

  if (currentView === 'profile') {
    return <SpecimenProfile onBack={() => setCurrentView('index')} onViewArchive={() => setCurrentView('archive')} />;
  }

  // The rest share the Sidebar
  return (
    <div className="flex flex-row h-screen w-full bg-background-light overflow-hidden text-text">
       <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
       <div className="flex-1 flex flex-col overflow-hidden h-full">
          {currentView === 'index' && <GreenhouseIndex onNavigate={setCurrentView} />}
          {currentView === 'archive' && <VisualArchive />}
       </div>
    </div>
  );
}

