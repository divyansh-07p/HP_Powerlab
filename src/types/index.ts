export type QualityStatus = 'accept' | 'conditional' | 'reject';

export interface PhotoScreeningResult {
  status: QualityStatus;
  confidence: number;
  reason: string;
  timestamp: Date;
}

export interface SensorData {
  moisture: number;
  weight: number;
  temperature: number;
  humidity: number;
  timestamp: Date;
}

export interface BiomassSupply {
  date: string;
  quantity: number;
  forecast: number;
}

export interface DecayRisk {
  batchId: string;
  location: string;
  hoursRemaining: number;
  riskLevel: 'high' | 'medium' | 'low';
}

export interface PickupLocation {
  id: string;
  name: string;
  priority: number;
  estimatedQuantity: number;
  spoilageRisk: 'high' | 'medium' | 'low';
  distance: number;
}

export interface Recommendation {
  type: 'pickup' | 'reject' | 'blend' | 'store';
  message: string;
  priority: 'high' | 'medium' | 'low';
}
