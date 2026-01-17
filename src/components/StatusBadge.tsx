import { QualityStatus } from '../types';

interface StatusBadgeProps {
  status: QualityStatus;
  label?: string;
}

export function StatusBadge({ status, label }: StatusBadgeProps) {
  const getStyles = () => {
    switch (status) {
      case 'accept':
        return 'bg-green-100 text-green-800 border-green-300';
      case 'conditional':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'reject':
        return 'bg-red-100 text-red-800 border-red-300';
    }
  };

  const getLabel = () => {
    if (label) return label;
    switch (status) {
      case 'accept':
        return 'Accepted';
      case 'conditional':
        return 'Conditional Accept';
      case 'reject':
        return 'Rejected';
    }
  };

  return (
    <span className={`px-4 py-2 rounded-lg border-2 font-semibold text-sm ${getStyles()}`}>
      {getLabel()}
    </span>
  );
}
