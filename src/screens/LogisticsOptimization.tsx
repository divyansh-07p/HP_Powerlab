import { Truck, MapPin, Fuel, Clock, AlertTriangle, ChevronRight } from 'lucide-react';
import { pickupLocations, todayStats } from '../data/mockData';

export function LogisticsOptimization() {
  const getRiskBadge = (risk: string) => {
    switch (risk) {
      case 'high':
        return 'bg-red-100 text-red-800 border-red-300';
      case 'medium':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'low':
        return 'bg-green-100 text-green-800 border-green-300';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-300';
    }
  };

  const sortedLocations = [...pickupLocations].sort((a, b) => a.priority - b.priority);
  const totalDistance = sortedLocations.reduce((sum, loc) => sum + loc.distance, 0);
  const totalQuantity = sortedLocations.reduce((sum, loc) => sum + loc.estimatedQuantity, 0);

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Logistics Optimization</h1>
        <p className="text-slate-600">AI-optimized pickup routes based on supply, decay risk, and distance</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-md border border-slate-200 p-4">
          <div className="flex items-center gap-2 mb-2">
            <Truck className="text-blue-600" size={20} />
            <span className="text-sm font-medium text-slate-600">Pickups Today</span>
          </div>
          <p className="text-3xl font-bold text-slate-900">{todayStats.pickupsScheduled}</p>
        </div>

        <div className="bg-white rounded-lg shadow-md border border-slate-200 p-4">
          <div className="flex items-center gap-2 mb-2">
            <MapPin className="text-green-600" size={20} />
            <span className="text-sm font-medium text-slate-600">Total Distance</span>
          </div>
          <p className="text-3xl font-bold text-slate-900">{totalDistance} <span className="text-lg text-slate-600">km</span></p>
        </div>

        <div className="bg-white rounded-lg shadow-md border border-slate-200 p-4">
          <div className="flex items-center gap-2 mb-2">
            <Fuel className="text-amber-600" size={20} />
            <span className="text-sm font-medium text-slate-600">Fuel Saved</span>
          </div>
          <p className="text-3xl font-bold text-slate-900">{todayStats.fuelSaved}%</p>
        </div>

        <div className="bg-white rounded-lg shadow-md border border-slate-200 p-4">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="text-slate-600" size={20} />
            <span className="text-sm font-medium text-slate-600">Est. Biomass</span>
          </div>
          <p className="text-3xl font-bold text-slate-900">{totalQuantity} <span className="text-lg text-slate-600">kg</span></p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md border border-slate-200 p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-slate-900">Optimized Pickup Sequence</h3>
          <span className="text-sm text-slate-600">Sorted by Priority</span>
        </div>

        <div className="space-y-3">
          {sortedLocations.map((location, index) => (
            <div
              key={location.id}
              className="border-2 border-slate-200 rounded-lg p-4 hover:border-blue-300 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg">
                  {index + 1}
                </div>

                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h4 className="font-bold text-slate-900">{location.name}</h4>
                    <span className={`px-2 py-1 rounded-md text-xs font-semibold border ${getRiskBadge(location.spoilageRisk)}`}>
                      {location.spoilageRisk.toUpperCase()} RISK
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-slate-600">
                    <span className="flex items-center gap-1">
                      <MapPin size={14} />
                      {location.distance} km
                    </span>
                    <span className="flex items-center gap-1">
                      <Truck size={14} />
                      {location.estimatedQuantity} kg
                    </span>
                    {location.spoilageRisk === 'high' && (
                      <span className="flex items-center gap-1 text-red-600 font-medium">
                        <AlertTriangle size={14} />
                        Process within 6 hours
                      </span>
                    )}
                  </div>
                </div>

                <ChevronRight className="text-slate-400" size={24} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-lg shadow-md border border-slate-200 p-6">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Route Optimization Logic</h3>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-red-100 text-red-600 rounded-full flex items-center justify-center font-bold">
                1
              </div>
              <div>
                <p className="font-semibold text-slate-900">High Spoilage Risk</p>
                <p className="text-sm text-slate-600">Priority given to locations with time-sensitive biomass</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-amber-100 text-amber-600 rounded-full flex items-center justify-center font-bold">
                2
              </div>
              <div>
                <p className="font-semibold text-slate-900">Quantity vs Distance</p>
                <p className="text-sm text-slate-600">Balance between biomass volume and travel efficiency</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="flex-shrink-0 w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center font-bold">
                3
              </div>
              <div>
                <p className="font-semibold text-slate-900">Route Clustering</p>
                <p className="text-sm text-slate-600">Group nearby locations to minimize fuel consumption</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md border border-slate-200 p-6">
          <h3 className="text-lg font-bold text-slate-900 mb-4">Today's Impact</h3>
          <div className="space-y-4">
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-sm font-semibold text-green-900 mb-1">Fuel Efficiency</p>
              <p className="text-2xl font-bold text-green-600 mb-1">18% Saved</p>
              <p className="text-sm text-green-700">vs. standard routing</p>
            </div>
            <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm font-semibold text-blue-900 mb-1">Time Saved</p>
              <p className="text-2xl font-bold text-blue-600 mb-1">1.5 hours</p>
              <p className="text-sm text-blue-700">Earlier completion time</p>
            </div>
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg">
              <p className="text-sm font-semibold text-amber-900 mb-1">Spoilage Prevented</p>
              <p className="text-2xl font-bold text-amber-600 mb-1">450 kg</p>
              <p className="text-sm text-amber-700">High-risk biomass secured</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
