export interface RateItemConfig {
  id: string;
  section: 'CIVIL & STRUCTURE' | 'INTERIOR';
  label: string;
  defaultRate: number;
  step: number;
}

export interface ManualItemConfig {
  id: string;
  label: string;
}

export const RATE_ITEMS: RateItemConfig[] = [
  { id: 'construction', section: 'CIVIL & STRUCTURE', label: 'Construction Cost', defaultRate: 2400, step: 50 },
  { id: 'parking', section: 'CIVIL & STRUCTURE', label: 'Parking', defaultRate: 1600, step: 50 },
  { id: 'oht', section: 'CIVIL & STRUCTURE', label: 'Over Head Tank', defaultRate: 30, step: 5 },
  { id: 'sump', section: 'CIVIL & STRUCTURE', label: 'Sump', defaultRate: 25, step: 5 },
  { id: 'septic', section: 'CIVIL & STRUCTURE', label: 'Septic Tank', defaultRate: 20, step: 5 },
  { id: 'basement-height', section: 'CIVIL & STRUCTURE', label: 'Basement Additional Height / sq.ft', defaultRate: 85, step: 5 },
  { id: 'rcc-flooring', section: 'CIVIL & STRUCTURE', label: 'RCC Flooring for Basement', defaultRate: 9000, step: 100 },
  { id: 'compound-wall', section: 'CIVIL & STRUCTURE', label: 'Compound Wall', defaultRate: 2800, step: 100 },
  { id: 'woodwork', section: 'INTERIOR', label: 'Interior Woodwork / Wardrobes', defaultRate: 1200, step: 50 },
  { id: 'false-ceiling', section: 'INTERIOR', label: 'False Ceiling (sq.ft)', defaultRate: 110, step: 10 },
  { id: 'modular-kitchen', section: 'INTERIOR', label: 'Modular Kitchen (Lump sum/sqft)', defaultRate: 180000, step: 500 },
  { id: 'painting', section: 'INTERIOR', label: 'Painting (Premium Luster/Emulsion)', defaultRate: 75, step: 5 },
];

export const MANUAL_ITEMS: ManualItemConfig[] = [
  { id: 'soil-test', label: 'Soil Test' },
  { id: 'approval-service', label: 'Approval Service' },
  { id: 'bore-motor', label: 'Bore with Submersible Motor (2HP)' },
  { id: 'eb', label: 'EB' },
  { id: 'building-approval', label: 'Building Approval' },
  { id: 'gate', label: 'Gate' },
];
