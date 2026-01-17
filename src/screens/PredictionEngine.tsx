import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { TrendingDown, AlertCircle, Clock } from 'lucide-react';
import { weeklySupplyData, monthlySupplyData, decayRisks } from '../data/mockData';

export function PredictionEngine() {
  const getRiskColor = (level: string) => {
    switch (level) {
      case 'high':
        return 'text-red-600 bg-red-50 border-red-200';
      case 'medium':
        return 'text-amber-600 bg-amber-50 border-amber-200';
      case 'low':
        return 'text-green-600 bg-green-50 border-green-200';
      default:
        return 'text-slate-600 bg-slate-50 border-slate-200';
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Prediction Engine</h1>
        <p className="text-slate-600">AI-powered supply forecasting and decay risk analysis</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow-md border border-slate-200 p-6">
          <div className="flex items-center gap-3 mb-2">
            <TrendingDown className="text-amber-600" size={24} />
            <h3 className="font-bold text-slate-900">Supply Alert</h3>
          </div>
          <p className="text-2xl font-bold text-amber-600 mb-1">Low Supply</p>
          <p className="text-sm text-slate-600">Expected Thu-Fri next week</p>
        </div>

        <div className="bg-white rounded-lg shadow-md border border-slate-200 p-6">
          <div className="flex items-center gap-3 mb-2">
            <AlertCircle className="text-red-600" size={24} />
            <h3 className="font-bold text-slate-900">Decay Risk</h3>
          </div>
          <p className="text-2xl font-bold text-red-600 mb-1">3 Batches</p>
          <p className="text-sm text-slate-600">High priority processing needed</p>
        </div>

        <div className="bg-white rounded-lg shadow-md border border-slate-200 p-6">
          <div className="flex items-center gap-3 mb-2">
            <Clock className="text-blue-600" size={24} />
            <h3 className="font-bold text-slate-900">Processing Time</h3>
          </div>
          <p className="text-2xl font-bold text-blue-600 mb-1">8 Hours</p>
          <p className="text-sm text-slate-600">Until first batch spoils</p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md border border-slate-200 p-6 mb-6">
        <h3 className="text-xl font-bold text-slate-900 mb-4">7-Day Supply Forecast</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={weeklySupplyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="date" stroke="#64748b" />
            <YAxis stroke="#64748b" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="quantity"
              stroke="#0ea5e9"
              strokeWidth={3}
              name="Actual Supply (kg)"
              dot={{ fill: '#0ea5e9', r: 5 }}
            />
            <Line
              type="monotone"
              dataKey="forecast"
              stroke="#10b981"
              strokeWidth={3}
              strokeDasharray="5 5"
              name="Predicted Supply (kg)"
              dot={{ fill: '#10b981', r: 5 }}
            />
          </LineChart>
        </ResponsiveContainer>
        <div className="mt-4 p-4 bg-amber-50 border border-amber-200 rounded-lg">
          <p className="text-sm font-semibold text-amber-900 mb-1">Insight</p>
          <p className="text-sm text-amber-700">
            Supply expected to drop below 900kg on Thursday. Recommend increasing collection from backup sources.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md border border-slate-200 p-6 mb-6">
        <h3 className="text-xl font-bold text-slate-900 mb-4">30-Day Supply Trend</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={monthlySupplyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="date" stroke="#64748b" />
            <YAxis stroke="#64748b" />
            <Tooltip
              contentStyle={{
                backgroundColor: '#fff',
                border: '1px solid #e2e8f0',
                borderRadius: '8px',
              }}
            />
            <Legend />
            <Bar dataKey="quantity" fill="#0ea5e9" name="Actual Supply (kg)" radius={[8, 8, 0, 0]} />
            <Bar dataKey="forecast" fill="#10b981" name="Predicted Supply (kg)" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
        <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm font-semibold text-blue-900 mb-1">Insight</p>
          <p className="text-sm text-blue-700">
            Week 4 shows 6.5% decline in supply. Seasonal pattern detected. Consider storage optimization.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow-md border border-slate-200 p-6">
        <h3 className="text-xl font-bold text-slate-900 mb-4">Decay Risk Alerts</h3>
        <div className="space-y-3">
          {decayRisks.map((risk) => (
            <div
              key={risk.batchId}
              className={`border-2 rounded-lg p-4 ${getRiskColor(risk.riskLevel)}`}
            >
              <div className="flex items-center justify-between mb-2">
                <div>
                  <h4 className="font-bold text-lg">{risk.batchId}</h4>
                  <p className="text-sm opacity-80">{risk.location}</p>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold">{risk.hoursRemaining}h</div>
                  <div className="text-xs uppercase font-semibold">{risk.riskLevel} Risk</div>
                </div>
              </div>
              <div className="text-sm font-medium">
                {risk.riskLevel === 'high' && '⚠ Process immediately to prevent spoilage'}
                {risk.riskLevel === 'medium' && '⏱ Schedule processing within 12 hours'}
                {risk.riskLevel === 'low' && '✓ Normal processing timeline acceptable'}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-slate-50 border border-slate-200 rounded-lg">
          <h4 className="font-semibold text-slate-900 mb-2">Recommendation</h4>
          <p className="text-sm text-slate-700">
            Prioritize processing of Batch B-021 from Storage Bay 2. High spoilage risk in 8 hours.
            Consider blending with fresh biomass to optimize methane yield.
          </p>
        </div>
      </div>
    </div>
  );
}
