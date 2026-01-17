import { BiomassSupply, DecayRisk, PickupLocation, Recommendation } from '../types';

export const weeklySupplyData: BiomassSupply[] = [
  { date: 'Mon', quantity: 1200, forecast: 1150 },
  { date: 'Tue', quantity: 1350, forecast: 1300 },
  { date: 'Wed', quantity: 980, forecast: 1100 },
  { date: 'Thu', quantity: 1100, forecast: 900 },
  { date: 'Fri', quantity: 850, forecast: 850 },
  { date: 'Sat', quantity: 920, forecast: 950 },
  { date: 'Sun', quantity: 1050, forecast: 1000 },
];

export const monthlySupplyData: BiomassSupply[] = [
  { date: 'Week 1', quantity: 7200, forecast: 7000 },
  { date: 'Week 2', quantity: 6800, forecast: 6500 },
  { date: 'Week 3', quantity: 7500, forecast: 7200 },
  { date: 'Week 4', quantity: 6200, forecast: 5800 },
];

export const decayRisks: DecayRisk[] = [
  { batchId: 'B-021', location: 'Storage Bay 2', hoursRemaining: 8, riskLevel: 'high' },
  { batchId: 'B-019', location: 'Collection Center A', hoursRemaining: 14, riskLevel: 'medium' },
  { batchId: 'B-023', location: 'Storage Bay 1', hoursRemaining: 22, riskLevel: 'low' },
];

export const pickupLocations: PickupLocation[] = [
  { id: 'L1', name: 'Ramnagar Village', priority: 1, estimatedQuantity: 450, spoilageRisk: 'high', distance: 12 },
  { id: 'L2', name: 'Ward 5 MSW Center', priority: 4, estimatedQuantity: 320, spoilageRisk: 'medium', distance: 8 },
  { id: 'L3', name: 'Keshavpur Farms', priority: 2, estimatedQuantity: 380, spoilageRisk: 'high', distance: 15 },
  { id: 'L4', name: 'Ward 3 Collection', priority: 5, estimatedQuantity: 280, spoilageRisk: 'low', distance: 6 },
  { id: 'L5', name: 'Sahyadri Agri Co-op', priority: 3, estimatedQuantity: 520, spoilageRisk: 'medium', distance: 18 },
];

export const recommendations: Recommendation[] = [
  { type: 'pickup', message: 'Pick up Ramnagar Village first - high spoilage risk', priority: 'high' },
  { type: 'reject', message: 'Reject Ward 5 MSW - moisture content exceeds limit', priority: 'high' },
  { type: 'blend', message: 'Blend wet MSW from Ward 3 with dry straw from Keshavpur', priority: 'medium' },
  { type: 'store', message: 'Store extra biomass today - low supply forecast for next 3 days', priority: 'medium' },
];

export const currentInventory = {
  total: 3200,
  available: 2100,
  reserved: 850,
  rejected: 250,
};

export const todayStats = {
  pickupsScheduled: 5,
  tripsCompleted: 2,
  totalDistance: 59,
  fuelSaved: 18,
};
