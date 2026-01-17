import { BarChart3, Package, AlertTriangle, TrendingUp, CheckCircle, XCircle } from 'lucide-react';
import { recommendations, currentInventory, decayRisks, pickupLocations } from '../data/mockData';

export function CommandDashboard() {
  const highPriorityPickups = pickupLocations.filter(loc => loc.priority <= 2);
  const criticalDecay = decayRisks.filter(risk => risk.riskLevel === 'high');

  const getRecommendationIcon = (type: string) => {
    switch (type) {
      case 'pickup':
        return <TrendingUp className="text-blue-600" size={20} />;
      case 'reject':
        return <XCircle className="text-red-600" size={20} />;
      case 'blend':
        return <BarChart3 className="text-amber-600" size={20} />;
      case 'store':
        return <Package className="text-green-600" size={20} />;
      default:
        return <CheckCircle className="text-slate-600" size={20} />;
    }
  };

  const getPriorityStyles = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'border-l-4 border-l-red-500 bg-red-50';
      case 'medium':
        return 'border-l-4 border-l-amber-500 bg-amber-50';
      case 'low':
        return 'border-l-4 border-l-blue-500 bg-blue-50';
      default:
        return 'border-l-4 border-l-slate-500 bg-slate-50';
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">CBG Plant Command Dashboard</h1>
        <p className="text-slate-600">Real-time operations control and decision support</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-md border border-slate-200 p-5">
          <div className="flex items-center gap-2 mb-2">
            <Package className="text-blue-600" size={20} />
            <span className="text-sm font-medium text-slate-600">Total Inventory</span>
          </div>
          <p className="text-3xl font-bold text-slate-900">{currentInventory.total}</p>
          <p className="text-xs text-slate-500 mt-1">kg biomass</p>
        </div>

        <div className="bg-white rounded-lg shadow-md border border-slate-200 p-5">
          <div className="flex items-center gap-2 mb-2">
            <CheckCircle className="text-green-600" size={20} />
            <span className="text-sm font-medium text-slate-600">Available</span>
          </div>
          <p className="text-3xl font-bold text-green-600">{currentInventory.available}</p>
          <p className="text-xs text-slate-500 mt-1">kg ready</p>
        </div>

        <div className="bg-white rounded-lg shadow-md border border-slate-200 p-5">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="text-amber-600" size={20} />
            <span className="text-sm font-medium text-slate-600">Reserved</span>
          </div>
          <p className="text-3xl font-bold text-amber-600">{currentInventory.reserved}</p>
          <p className="text-xs text-slate-500 mt-1">kg in process</p>
        </div>

        <div className="bg-white rounded-lg shadow-md border border-slate-200 p-5">
          <div className="flex items-center gap-2 mb-2">
            <XCircle className="text-red-600" size={20} />
            <span className="text-sm font-medium text-slate-600">Rejected</span>
          </div>
          <p className="text-3xl font-bold text-red-600">{currentInventory.rejected}</p>
          <p className="text-xs text-slate-500 mt-1">kg rejected</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow-md border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <AlertTriangle className="text-red-600" size={24} />
            <h3 className="text-xl font-bold text-slate-900">Critical Alerts</h3>
          </div>

          <div className="space-y-3">
            {criticalDecay.map((risk) => (
              <div key={risk.batchId} className="p-4 bg-red-50 border-2 border-red-200 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold text-red-900">{risk.batchId}</h4>
                  <span className="text-2xl font-bold text-red-600">{risk.hoursRemaining}h</span>
                </div>
                <p className="text-sm text-red-700">{risk.location}</p>
                <p className="text-sm font-semibold text-red-900 mt-2">⚠ Process immediately to prevent spoilage</p>
              </div>
            ))}

            <div className="p-4 bg-amber-50 border-2 border-amber-200 rounded-lg">
              <h4 className="font-bold text-amber-900 mb-1">Supply Shortage Alert</h4>
              <p className="text-sm text-amber-700">
                Low supply expected Thu-Fri next week. Activate backup collection sources.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md border border-slate-200 p-6">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="text-blue-600" size={24} />
            <h3 className="text-xl font-bold text-slate-900">Today's Priorities</h3>
          </div>

          <div className="space-y-3">
            {highPriorityPickups.map((location) => (
              <div key={location.id} className="p-4 bg-blue-50 border-2 border-blue-200 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold text-blue-900">{location.name}</h4>
                  <span className="px-2 py-1 bg-blue-200 text-blue-900 rounded text-xs font-bold">
                    PRIORITY {location.priority}
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-blue-700">{location.estimatedQuantity} kg estimated</span>
                  <span className="text-blue-700">{location.distance} km away</span>
                </div>
                {location.spoilageRisk === 'high' && (
                  <p className="text-sm font-semibold text-red-600 mt-2">⚠ High spoilage risk - urgent pickup</p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md border border-slate-200 p-6">
        <div className="flex items-center gap-2 mb-4">
          <BarChart3 className="text-slate-700" size={24} />
          <h3 className="text-xl font-bold text-slate-900">AI Recommendations</h3>
        </div>

        <div className="space-y-3">
          {recommendations.map((rec, index) => (
            <div key={index} className={`p-4 rounded-lg ${getPriorityStyles(rec.priority)}`}>
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-1">
                  {getRecommendationIcon(rec.type)}
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-1 bg-white rounded text-xs font-bold uppercase">
                      {rec.type}
                    </span>
                    <span className="px-2 py-1 bg-white rounded text-xs font-bold uppercase text-slate-600">
                      {rec.priority} Priority
                    </span>
                  </div>
                  <p className="text-slate-900 font-medium">{rec.message}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-slate-100 border-2 border-slate-300 rounded-lg">
          <h4 className="font-bold text-slate-900 mb-2">System Status</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
            <div>
              <span className="text-slate-600">AI Photo Screening</span>
              <p className="font-bold text-green-600">✓ Active</p>
            </div>
            <div>
              <span className="text-slate-600">IoT Sensors</span>
              <p className="font-bold text-green-600">✓ Online</p>
            </div>
            <div>
              <span className="text-slate-600">Prediction Engine</span>
              <p className="font-bold text-green-600">✓ Running</p>
            </div>
            <div>
              <span className="text-slate-600">Route Optimization</span>
              <p className="font-bold text-green-600">✓ Updated</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
