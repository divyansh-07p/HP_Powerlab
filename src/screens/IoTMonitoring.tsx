import { useState, useEffect } from 'react';
import { Droplets, Weight, Thermometer, Wind, Activity } from 'lucide-react';
import { SensorCard } from '../components/SensorCard';
import { StatusBadge } from '../components/StatusBadge';
import { SensorData, QualityStatus } from '../types';

const generateRealisticSensorData = (): SensorData => ({
  moisture: Math.floor(Math.random() * 60) + 20,
  weight: Math.floor(Math.random() * 200) + 300,
  temperature: Math.floor(Math.random() * 15) + 25,
  humidity: Math.floor(Math.random() * 30) + 40,
  timestamp: new Date(),
});

export function IoTMonitoring() {
  const [sensorData, setSensorData] = useState<SensorData>(generateRealisticSensorData());
  const [isLive, setIsLive] = useState(false);
  const [decision, setDecision] = useState<{
    status: QualityStatus;
    reason: string;
  } | null>(null);

  useEffect(() => {
    if (!isLive) return;

    const interval = setInterval(() => {
      setSensorData(generateRealisticSensorData());
    }, 3000);

    return () => clearInterval(interval);
  }, [isLive]);

  const evaluateQuality = (data: SensorData): { status: QualityStatus; reason: string } => {
    if (data.moisture > 60 || data.temperature > 40) {
      return {
        status: 'reject',
        reason: `${data.moisture > 60 ? 'Moisture exceeds 60%' : ''} ${data.temperature > 40 ? 'Temperature exceeds 40°C' : ''}`.trim(),
      };
    }

    if (data.moisture >= 35 && data.moisture <= 50) {
      return {
        status: 'conditional',
        reason: 'Moisture content between 35-50%. Requires mixing with dry biomass before processing.',
      };
    }

    return {
      status: 'accept',
      reason: 'All parameters within acceptable range. Ready for processing.',
    };
  };

  const handleStartMonitoring = () => {
    setIsLive(true);
    const evaluation = evaluateQuality(sensorData);
    setDecision(evaluation);
  };

  const handleNewBatch = () => {
    const newData = generateRealisticSensorData();
    setSensorData(newData);
    const evaluation = evaluateQuality(newData);
    setDecision(evaluation);
  };

  const getSensorStatus = (type: string, value: number) => {
    if (type === 'moisture') {
      if (value > 60) return 'critical';
      if (value >= 35) return 'warning';
      return 'normal';
    }
    if (type === 'temperature') {
      if (value > 40) return 'critical';
      if (value > 35) return 'warning';
      return 'normal';
    }
    return 'normal';
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-3xl font-bold text-slate-900">IoT Quality Monitoring</h1>
          <div className="flex items-center gap-2">
            {isLive && (
              <div className="flex items-center gap-2 px-3 py-1 bg-green-100 border border-green-300 rounded-full">
                <Activity className="text-green-600 animate-pulse" size={16} />
                <span className="text-sm font-medium text-green-800">Live</span>
              </div>
            )}
          </div>
        </div>
        <p className="text-slate-600">Real-time sensor monitoring at collection center</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <SensorCard
          icon={Droplets}
          label="Moisture Content"
          value={sensorData.moisture}
          unit="%"
          status={getSensorStatus('moisture', sensorData.moisture)}
        />
        <SensorCard
          icon={Weight}
          label="Weight"
          value={sensorData.weight}
          unit="kg"
          status="normal"
        />
        <SensorCard
          icon={Thermometer}
          label="Temperature"
          value={sensorData.temperature}
          unit="°C"
          status={getSensorStatus('temperature', sensorData.temperature)}
        />
        <SensorCard
          icon={Wind}
          label="Humidity"
          value={sensorData.humidity}
          unit="%"
          status="normal"
        />
      </div>

      {decision && (
        <div className="bg-white rounded-lg shadow-md border border-slate-200 p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-slate-900">Quality Assessment</h3>
            <StatusBadge status={decision.status} />
          </div>

          <div className="bg-slate-50 rounded-lg p-4 mb-4">
            <h4 className="font-semibold text-slate-900 mb-2">Decision Reason</h4>
            <p className="text-slate-700">{decision.reason}</p>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-4 bg-slate-50 rounded-lg">
              <div className="text-2xl font-bold text-slate-900 mb-1">{sensorData.moisture}%</div>
              <div className="text-sm text-slate-600">Moisture</div>
              <div className="text-xs text-slate-500 mt-1">
                {sensorData.moisture < 35 ? '✓ Accept' : sensorData.moisture <= 50 ? '⚠ Conditional' : '✗ Reject'}
              </div>
            </div>
            <div className="text-center p-4 bg-slate-50 rounded-lg">
              <div className="text-2xl font-bold text-slate-900 mb-1">{sensorData.temperature}°C</div>
              <div className="text-sm text-slate-600">Temperature</div>
              <div className="text-xs text-slate-500 mt-1">
                {sensorData.temperature <= 40 ? '✓ Normal' : '✗ Too High'}
              </div>
            </div>
            <div className="text-center p-4 bg-slate-50 rounded-lg">
              <div className="text-2xl font-bold text-slate-900 mb-1">{sensorData.weight} kg</div>
              <div className="text-sm text-slate-600">Weight</div>
              <div className="text-xs text-slate-500 mt-1">✓ Recorded</div>
            </div>
          </div>
        </div>
      )}

      <div className="bg-white rounded-lg shadow-md border border-slate-200 p-6">
        <h3 className="text-lg font-bold text-slate-900 mb-4">Decision Rules</h3>
        <div className="space-y-3">
          <div className="flex items-start gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
            <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
            <div>
              <div className="font-semibold text-green-900">Accept</div>
              <div className="text-sm text-green-700">Moisture &lt; 35%</div>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-amber-50 border border-amber-200 rounded-lg">
            <div className="w-2 h-2 bg-amber-600 rounded-full mt-2"></div>
            <div>
              <div className="font-semibold text-amber-900">Conditional Accept</div>
              <div className="text-sm text-amber-700">Moisture 35-50%</div>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-red-50 border border-red-200 rounded-lg">
            <div className="w-2 h-2 bg-red-600 rounded-full mt-2"></div>
            <div>
              <div className="font-semibold text-red-900">Reject</div>
              <div className="text-sm text-red-700">Moisture &gt; 60% OR Temperature &gt; 40°C</div>
            </div>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          {!isLive && (
            <button
              onClick={handleStartMonitoring}
              className="flex-1 py-3 bg-slate-700 text-white rounded-lg hover:bg-slate-800 transition-colors font-medium"
            >
              Start Live Monitoring
            </button>
          )}
          <button
            onClick={handleNewBatch}
            className="flex-1 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
          >
            Test New Batch
          </button>
        </div>
      </div>
    </div>
  );
}
