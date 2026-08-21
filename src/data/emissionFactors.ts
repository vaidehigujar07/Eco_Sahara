import { EmissionFactor } from '../types/carbon';

export const EMISSION_FACTORS: EmissionFactor[] = [
  // Transportation
  {
    id: 'ef_petrol_car',
    name: 'Petrol Car Commute',
    category: 'transportation',
    unit: 'km',
    factorKgCO2ePerUnit: 0.192,
    source: 'DEFRA 2023 / CEA India',
    confidence: 'High',
    region: 'India'
  },
  {
    id: 'ef_ev_car',
    name: 'Electric Vehicle (Grid Charged)',
    category: 'transportation',
    unit: 'km',
    factorKgCO2ePerUnit: 0.071,
    source: 'CEA India Grid Baseline 2023',
    confidence: 'High',
    region: 'India'
  },
  {
    id: 'ef_two_wheeler',
    name: 'Petrol 2-Wheeler (Motorbike/Scooter)',
    category: 'transportation',
    unit: 'km',
    factorKgCO2ePerUnit: 0.052,
    source: 'India ARAI Fuel Efficiency Data',
    confidence: 'High',
    region: 'India'
  },
  {
    id: 'ef_metro',
    name: 'Metro Rail Transport',
    category: 'transportation',
    unit: 'km',
    factorKgCO2ePerUnit: 0.028,
    source: 'Pune Metro Rail Corp & CEA Grid',
    confidence: 'High',
    region: 'Maharashtra'
  },
  {
    id: 'ef_bus',
    name: 'Public Bus Transport',
    category: 'transportation',
    unit: 'km',
    factorKgCO2ePerUnit: 0.045,
    source: 'PMPML Pune Bus Emission Factor',
    confidence: 'Medium',
    region: 'Pune'
  },
  {
    id: 'ef_cycle_walk',
    name: 'Bicycle / Walking',
    category: 'transportation',
    unit: 'km',
    factorKgCO2ePerUnit: 0.0,
    source: 'IPCC Zero Tailpipe Emission',
    confidence: 'High',
    region: 'Global'
  },

  // Energy
  {
    id: 'ef_grid_electricity',
    name: 'MSEDCL Grid Electricity',
    category: 'energy',
    unit: 'kWh',
    factorKgCO2ePerUnit: 0.71,
    source: 'Central Electricity Authority India 2023',
    confidence: 'High',
    region: 'Maharashtra'
  },
  {
    id: 'ef_solar_rooftop',
    name: 'Rooftop Solar PV',
    category: 'energy',
    unit: 'kWh',
    factorKgCO2ePerUnit: 0.045, // lifecycle PV panel manufacturing
    source: 'NREL Solar Lifecycle Assessment',
    confidence: 'High',
    region: 'Global'
  },

  // Food
  {
    id: 'ef_diet_high_meat',
    name: 'High Meat Content Diet',
    category: 'food',
    unit: 'day',
    factorKgCO2ePerUnit: 7.20,
    source: 'Poore & Nemecek (Science 2018 / Oxford)',
    confidence: 'High',
    region: 'Global'
  },
  {
    id: 'ef_diet_balanced',
    name: 'Balanced Meat & Plant Diet',
    category: 'food',
    unit: 'day',
    factorKgCO2ePerUnit: 4.80,
    source: 'Oxford Food Emission Database',
    confidence: 'High',
    region: 'Global'
  },
  {
    id: 'ef_diet_flexitarian',
    name: 'Flexitarian Diet',
    category: 'food',
    unit: 'day',
    factorKgCO2ePerUnit: 3.50,
    source: 'EAT-Lancet Commission 2019',
    confidence: 'High',
    region: 'Global'
  },
  {
    id: 'ef_diet_vegetarian',
    name: 'Indian Vegetarian Diet',
    category: 'food',
    unit: 'day',
    factorKgCO2ePerUnit: 2.20,
    source: 'ICMR / Oxford Life Cycle Analysis',
    confidence: 'High',
    region: 'India'
  },
  {
    id: 'ef_diet_vegan',
    name: 'Plant-Based Vegan Diet',
    category: 'food',
    unit: 'day',
    factorKgCO2ePerUnit: 1.50,
    source: 'Science Journal 2018 Study',
    confidence: 'High',
    region: 'Global'
  },

  // Waste
  {
    id: 'ef_waste_unsegregated',
    name: 'Unsegregated Landfill Waste',
    category: 'waste',
    unit: 'kg',
    factorKgCO2ePerUnit: 0.95,
    source: 'CPCB India Solid Waste Emission Guide',
    confidence: 'Medium',
    region: 'India'
  },
  {
    id: 'ef_waste_composted',
    name: 'Composted Organic Waste',
    category: 'waste',
    unit: 'kg',
    factorKgCO2ePerUnit: 0.12,
    source: 'IPCC Waste Sector Guidelines',
    confidence: 'High',
    region: 'Global'
  },

  // Digital
  {
    id: 'ef_digital_usage',
    name: 'Screen & Cloud Computation',
    category: 'digital',
    unit: 'hour',
    factorKgCO2ePerUnit: 0.036,
    source: 'IEA Data Centre Energy Study 2023',
    confidence: 'Medium',
    region: 'Global'
  }
];
