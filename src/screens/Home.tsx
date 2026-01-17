import { Camera, Activity, TrendingUp, Truck, LayoutDashboard, ArrowRight } from 'lucide-react';

interface HomeProps {
  onNavigate: (screen: string) => void;
}

export function Home({ onNavigate }: HomeProps) {
  const features = [
    {
      id: 'photo-screening',
      title: 'AI Photo Pre-Screening',
      description: 'Upload biomass images for instant quality assessment before dispatch',
      icon: Camera,
      color: 'bg-blue-600',
      gradient: 'from-blue-500 to-blue-700',
    },
    {
      id: 'iot-monitoring',
      title: 'IoT Quality Monitoring',
      description: 'Real-time sensor monitoring at collection centers with automatic accept/reject',
      icon: Activity,
      color: 'bg-green-600',
      gradient: 'from-green-500 to-green-700',
    },
    {
      id: 'prediction',
      title: 'Prediction Engine',
      description: 'AI-powered supply forecasting and decay risk analysis',
      icon: TrendingUp,
      color: 'bg-amber-600',
      gradient: 'from-amber-500 to-amber-700',
    },
    {
      id: 'logistics',
      title: 'Logistics Optimization',
      description: 'Optimized pickup routes based on spoilage risk and distance',
      icon: Truck,
      color: 'bg-slate-600',
      gradient: 'from-slate-500 to-slate-700',
    },
    {
      id: 'command',
      title: 'Command Dashboard',
      description: 'Central operations control with AI recommendations',
      icon: LayoutDashboard,
      color: 'bg-slate-700',
      gradient: 'from-slate-600 to-slate-800',
    },
  ];

  return (
    <div className="max-w-7xl mx-auto">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold text-slate-900 mb-4">BioFlow AI</h1>
        <p className="text-xl text-slate-600 mb-2">
          Intelligent Biomass Supply Chain Management
        </p>
        <p className="text-slate-500">
          Stabilize supply, reduce spoilage, and optimize logistics for CBG plants
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <button
              key={feature.id}
              onClick={() => onNavigate(feature.id)}
              className="bg-white rounded-xl shadow-lg border-2 border-slate-200 p-6 hover:border-blue-400 hover:shadow-xl transition-all duration-200 text-left group"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-lg bg-gradient-to-br ${feature.gradient} text-white`}>
                  <Icon size={28} />
                </div>
                <ArrowRight className="text-slate-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{feature.title}</h3>
              <p className="text-slate-600">{feature.description}</p>
            </button>
          );
        })}
      </div>

      <div className="bg-gradient-to-r from-blue-600 to-slate-700 rounded-xl shadow-xl text-white p-8">
        <h2 className="text-2xl font-bold mb-4">System Capabilities</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <div className="text-3xl font-bold mb-2">18%</div>
            <div className="text-blue-100">Fuel cost reduction</div>
          </div>
          <div>
            <div className="text-3xl font-bold mb-2">40%</div>
            <div className="text-blue-100">Less biomass spoilage</div>
          </div>
          <div>
            <div className="text-3xl font-bold mb-2">95%</div>
            <div className="text-blue-100">AI screening accuracy</div>
          </div>
        </div>
      </div>
    </div>
  );
}
