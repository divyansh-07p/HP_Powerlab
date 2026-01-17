import { LucideIcon } from 'lucide-react';

interface SensorCardProps {
  icon: LucideIcon;
  label: string;
  value: number;
  unit: string;
  status: 'normal' | 'warning' | 'critical';
}

export function SensorCard({ icon: Icon, label, value, unit, status }: SensorCardProps) {
  const getStatusColor = () => {
    switch (status) {
      case 'normal':
        return 'border-green-300 bg-green-50';
      case 'warning':
        return 'border-amber-300 bg-amber-50';
      case 'critical':
        return 'border-red-300 bg-red-50';
    }
  };

  return (
    <div className={`border-2 rounded-lg p-6 ${getStatusColor()}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <Icon size={20} className="text-slate-600" />
            <span className="text-sm font-medium text-slate-600">{label}</span>
          </div>
          <div className="text-3xl font-bold text-slate-900">
            {value}
            <span className="text-lg text-slate-600 ml-1">{unit}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
