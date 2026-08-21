export interface CarbonEquivalent {
  id: string;
  label: string;
  count: number;
  unit: string;
  iconName: string; // e.g. "TreePine", "Utensils", "Car", "Zap", "Smartphone", "Plane"
  formula: string;
  assumption: string;
  source: string;
  confidence: 'High' | 'Medium' | 'Estimated';
  approximatePhrase: string; // e.g. "Approximately equivalent to growing 3 native trees for 1 year"
}
