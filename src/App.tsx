import { useState } from 'react';
import { Home as HomeIcon, Camera, Activity, TrendingUp, Truck, LayoutDashboard } from 'lucide-react';
import { Home } from './screens/Home';
import { PhotoScreening } from './screens/PhotoScreening';
import { IoTMonitoring } from './screens/IoTMonitoring';
import { PredictionEngine } from './screens/PredictionEngine';
import { LogisticsOptimization } from './screens/LogisticsOptimization';
import { CommandDashboard } from './screens/CommandDashboard';

type Screen = 'home' | 'photo-screening' | 'iot-monitoring' | 'prediction' | 'logistics' | 'command';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');

  const navigation = [
    { id: 'home', label: 'Home', icon: HomeIcon },
    { id: 'command', label: 'Command', icon: LayoutDashboard },
    { id: 'photo-screening', label: 'Photo Screening', icon: Camera },
    { id: 'iot-monitoring', label: 'IoT Monitoring', icon: Activity },
    { id: 'prediction', label: 'Predictions', icon: TrendingUp },
    { id: 'logistics', label: 'Logistics', icon: Truck },
  ];

  const renderScreen = () => {
    switch (currentScreen) {
      case 'home':
        return <Home onNavigate={(screen) => setCurrentScreen(screen as Screen)} />;
      case 'photo-screening':
        return <PhotoScreening />;
      case 'iot-monitoring':
        return <IoTMonitoring />;
      case 'prediction':
        return <PredictionEngine />;
      case 'logistics':
        return <LogisticsOptimization />;
      case 'command':
        return <CommandDashboard />;
      default:
        return <Home onNavigate={(screen) => setCurrentScreen(screen as Screen)} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-100">
      <nav className="bg-white shadow-md border-b-2 border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => setCurrentScreen('home')}
              className="flex items-center gap-3 hover:opacity-80 transition-opacity"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-slate-700 rounded-lg flex items-center justify-center">
                <LayoutDashboard className="text-white" size={24} />
              </div>
              <div className="text-left">
                <h1 className="text-xl font-bold text-slate-900">BioFlow AI</h1>
                <p className="text-xs text-slate-500">Supply Chain Intelligence</p>
              </div>
            </button>

            <div className="flex items-center gap-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                const isActive = currentScreen === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setCurrentScreen(item.id as Screen)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                      isActive
                        ? 'bg-slate-700 text-white shadow-md'
                        : 'text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <Icon size={18} />
                    <span className="hidden md:inline">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-6 py-8">
        {renderScreen()}
      </main>

      <footer className="bg-white border-t-2 border-slate-200 mt-12">
        <div className="max-w-7xl mx-auto px-6 py-6 text-center text-sm text-slate-500">
          BioFlow AI - Intelligent Biomass Supply Chain Management for CBG Plants
        </div>
      </footer>
    </div>
  );
}

export default App;
