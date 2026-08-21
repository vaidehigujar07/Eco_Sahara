import { CarbonEquivalent } from '../types/equivalents';

/**
 * Deterministic Carbon Equivalents Engine for Eco Sahara.
 * Converts kg CO₂e savings or emissions into human-relatable approximate comparisons.
 * Every equivalent is explicitly framed as an approximation with documented formula and source.
 */

export function calculateCarbonEquivalents(kgCO2e: number): CarbonEquivalent[] {
  const amount = Math.max(0.1, kgCO2e);

  // 1. Native Trees Equivalents
  const treeYears = Number((amount / 22.5).toFixed(1));
  const treeEquiv: CarbonEquivalent = {
    id: 'eq_trees',
    label: 'Native Indian Neem Trees',
    count: treeYears >= 1 ? Math.round(treeYears) : Number(treeYears.toFixed(2)),
    unit: treeYears === 1 ? 'tree grown 1 year' : 'trees grown 1 year',
    iconName: 'TreePine',
    formula: 'Equivalent Trees = CO₂e kg / 22.5 kg CO₂e/yr',
    assumption: 'Mature Azadirachta indica absorbing 22.5 kg CO₂e per year in peninsular India',
    source: 'ICAR / Indian Council of Forestry Research',
    confidence: 'High',
    approximatePhrase: `Approximately equivalent to growing ${treeYears >= 1 ? Math.round(treeYears) : treeYears} native Indian Neem tree(s) for 1 year`,
  };

  // 2. Plant-based Regional Meals
  const mealCount = Math.round(amount / 1.8);
  const mealEquiv: CarbonEquivalent = {
    id: 'eq_meals',
    label: 'Plant-Rich Regional Meals',
    count: Math.max(1, mealCount),
    unit: mealCount === 1 ? 'plant-based meal' : 'plant-based meals',
    iconName: 'Utensils',
    formula: 'Equivalent Meals = CO₂e kg / 1.8 kg saved per meal',
    assumption: 'Swapping a high-impact meat meal for Maharashtrian Pithla Bhakri or Dal Tadka',
    source: 'Oxford Food LCA & ICMR Guidelines',
    confidence: 'High',
    approximatePhrase: `Approximately equivalent to choosing ${Math.max(1, mealCount)} plant-based regional meal(s)`,
  };

  // 3. Short Petrol Car Drives Avoided
  const carKm = Math.round(amount / 0.192);
  const carEquiv: CarbonEquivalent = {
    id: 'eq_car_drives',
    label: 'Petrol Car Driving Avoided',
    count: carKm,
    unit: 'km driven',
    iconName: 'Car',
    formula: 'Equivalent Km = CO₂e kg / 0.192 kg CO₂e/km',
    assumption: 'Average Indian hatchback petrol car (12 km/L fuel efficiency)',
    source: 'DEFRA 2023 / CEA India Baseline',
    confidence: 'High',
    approximatePhrase: `Approximately equivalent to avoiding ${carKm} km of solo petrol car driving in urban Pune traffic`,
  };

  // 4. Smartphone Charges
  const charges = Math.round(amount / 0.0084);
  const phoneEquiv: CarbonEquivalent = {
    id: 'eq_phone_charges',
    label: 'Smartphone Battery Charges',
    count: charges,
    unit: 'full battery charges',
    iconName: 'Smartphone',
    formula: 'Equivalent Charges = CO₂e kg / 0.0084 kg CO₂e per 15Wh charge',
    assumption: '4000mAh smartphone battery charged on MSEDCL grid electricity',
    source: 'US EPA Greenhouse Gas Equivalencies',
    confidence: 'High',
    approximatePhrase: `Approximately equivalent to ${charges.toLocaleString('en-IN')} smartphone full battery charges`,
  };

  return [treeEquiv, mealEquiv, carEquiv, phoneEquiv];
}
