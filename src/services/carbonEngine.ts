import { OnboardingAnswers } from '../types/user';
import { UserFootprintSummary, SectorFootprint, CarbonLeak, CarbonBudget, CarbonCalculationDetail } from '../types/carbon';
import { EMISSION_FACTORS } from '../data/emissionFactors';
import { VerifiedUserAction } from '../types/actions';

/**
 * Deterministic Carbon Calculation Engine for Eco Sahara.
 * Uses official IPCC, DEFRA, and Central Electricity Authority (CEA) India emission factors.
 * Every calculation exposes explicit value, category, input, emission factor, assumption, source, and confidence.
 */
export function calculateOnboardingFootprint(answers: OnboardingAnswers): UserFootprintSummary {
  const householdScale = Math.max(1, answers.householdSize || 1);

  // 1. Transport Sector
  let transportFactor = 0.192; // default petrol car
  let transportInput = '40 km solo petrol car commute';
  if (answers.commuteType === 'ev_car') {
    transportFactor = 0.071;
    transportInput = '40 km EV car commute (grid charged)';
  } else if (answers.commuteType === 'two_wheeler') {
    transportFactor = 0.052;
    transportInput = '40 km petrol 2-wheeler commute';
  } else if (answers.commuteType === 'public_transit') {
    transportFactor = 0.035;
    transportInput = '40 km Pune Metro & Bus transit';
  } else if (answers.commuteType === 'cycle_walk') {
    transportFactor = 0.0;
    transportInput = '40 km bicycle / walking commute';
  }

  const dailyKm = answers.dailyCommuteKm || 40;
  const rawTransport = dailyKm * transportFactor;
  const transportKg = Number(rawTransport.toFixed(1));

  const transportDetail: CarbonCalculationDetail = {
    valueKg: transportKg,
    category: 'transportation',
    input: `${dailyKm} km/day ${(answers.commuteType || answers.primaryCommute || 'car_petrol').replace('_', ' ')}`,
    emissionFactor: transportFactor,
    unit: 'km',
    assumption: 'Average Indian urban traffic fuel efficiency (12 km/L petrol)',
    source: 'DEFRA 2023 / CEA India Baseline',
    confidence: 'High',
    dataState: 'ESTIMATED',
  };

  // 2. Household Energy Sector
  const monthlyKwh = answers.monthlyElectricityKwh || 750;
  const dailyHouseholdKwh = monthlyKwh / 30;
  let gridEf = 0.71;
  let energyInput = `${monthlyKwh} kWh/month MSEDCL Grid Electricity`;
  if (answers.primaryEnergySource === 'solar_rooftop') {
    gridEf = 0.045;
    energyInput = `${monthlyKwh} kWh/month Rooftop Solar PV`;
  } else if (answers.primaryEnergySource === 'grid_green_tariff') {
    gridEf = 0.25;
    energyInput = `${monthlyKwh} kWh/month Green Tariff Electricity`;
  }

  const householdEnergyTotal = dailyHouseholdKwh * gridEf;
  const perCapitaEnergy = answers.mode === 'family' ? householdEnergyTotal / householdScale : householdEnergyTotal * 0.7;
  const energyKg = Number(perCapitaEnergy.toFixed(1));

  const energyDetail: CarbonCalculationDetail = {
    valueKg: energyKg,
    category: 'energy',
    input: energyInput,
    emissionFactor: gridEf,
    unit: 'kWh',
    assumption: `Shared household energy divided across ${householdScale} members`,
    source: 'Central Electricity Authority India (CEA) 2023',
    confidence: 'High',
    dataState: 'ESTIMATED',
  };

  // 3. Food Sector
  let foodFactor = 4.8;
  if (answers.dietaryPreference === 'high_meat') foodFactor = 7.2;
  else if (answers.dietaryPreference === 'flexitarian') foodFactor = 3.5;
  else if (answers.dietaryPreference === 'vegetarian') foodFactor = 2.2;
  else if (answers.dietaryPreference === 'vegan') foodFactor = 1.5;
  const foodKg = Number(foodFactor.toFixed(1));

  const foodDetail: CarbonCalculationDetail = {
    valueKg: foodKg,
    category: 'food',
    input: `${answers.dietaryPreference || 'Balanced'} dietary pattern`,
    emissionFactor: foodFactor,
    unit: 'day',
    assumption: 'Full LCA farm gate, cold chain, and household cooking gas included',
    source: 'Oxford Food Emission Database (Poore & Nemecek 2018)',
    confidence: 'High',
    dataState: 'ESTIMATED',
  };

  // 4. Shopping Sector
  let shoppingKg = 1.5;
  if (answers.shoppingFrequency === 'minimal') shoppingKg = 0.8;
  else if (answers.shoppingFrequency === 'frequent') shoppingKg = 3.2;

  const shoppingDetail: CarbonCalculationDetail = {
    valueKg: shoppingKg,
    category: 'shopping',
    input: `${answers.shoppingFrequency || 'Moderate'} clothing & goods purchasing`,
    emissionFactor: 1.5,
    unit: 'day',
    assumption: 'Embodied carbon of retail goods manufacturing and freight',
    source: 'Ecoinvent Lifecycle Inventory Data',
    confidence: 'Medium',
    dataState: 'ESTIMATED',
  };

  // 5. Waste Sector
  let wasteKg = 0.7;
  if (answers.wasteSegregation === 'full_composting') wasteKg = 0.2;
  else if (answers.wasteSegregation === 'none') wasteKg = 1.4;

  const wasteDetail: CarbonCalculationDetail = {
    valueKg: wasteKg,
    category: 'waste',
    input: `${answers.wasteSegregation || 'Partial'} waste segregation`,
    emissionFactor: answers.wasteSegregation === 'none' ? 0.95 : 0.45,
    unit: 'kg',
    assumption: 'Anaerobic landfill methane decay vs aerobic compost carbon sink',
    source: 'CPCB India Solid Waste Guidelines',
    confidence: 'Medium',
    dataState: 'ESTIMATED',
  };

  // 6. Digital Sector
  const digitalHours = answers.digitalHoursPerDay || 8;
  const digitalKg = Number((digitalHours * 0.036).toFixed(1));

  const digitalDetail: CarbonCalculationDetail = {
    valueKg: digitalKg,
    category: 'digital',
    input: `${digitalHours} hrs/day screen & cloud compute`,
    emissionFactor: 0.036,
    unit: 'hour',
    assumption: 'Device power consumption + data centre network transmission',
    source: 'IEA Data Centre Energy Report 2023',
    confidence: 'Medium',
    dataState: 'ESTIMATED',
  };

  const totalKg = Number((transportKg + energyKg + foodKg + shoppingKg + wasteKg + digitalKg).toFixed(1));

  const sectors: SectorFootprint[] = [
    {
      category: 'transportation',
      label: 'Transportation',
      amountKg: transportKg,
      percentage: Math.round((transportKg / totalKg) * 100),
      color: '#1A3326',
      iconName: 'Car',
      primaryContributor: answers.commuteType === 'petrol_car' ? 'Solo Petrol Car Commute (40 km/day)' : 'Daily Transit',
      calculationDetail: transportDetail,
    },
    {
      category: 'energy',
      label: 'Household Energy',
      amountKg: energyKg,
      percentage: Math.round((energyKg / totalKg) * 100),
      color: '#4E8865',
      iconName: 'Zap',
      primaryContributor: `${monthlyKwh} kWh/mo Grid Electricity (MSEDCL)`,
      calculationDetail: energyDetail,
    },
    {
      category: 'food',
      label: 'Food & Diet',
      amountKg: foodKg,
      percentage: Math.round((foodKg / totalKg) * 100),
      color: '#8C5E47',
      iconName: 'Utensils',
      primaryContributor: `${answers.dietaryPreference || 'Balanced'} Diet`,
      calculationDetail: foodDetail,
    },
    {
      category: 'shopping',
      label: 'Shopping & Consumption',
      amountKg: shoppingKg,
      percentage: Math.round((shoppingKg / totalKg) * 100),
      color: '#D9A27F',
      iconName: 'ShoppingBag',
      primaryContributor: `${answers.shoppingFrequency || 'Moderate'} Goods Consumption`,
      calculationDetail: shoppingDetail,
    },
    {
      category: 'waste',
      label: 'Waste & Discard',
      amountKg: wasteKg,
      percentage: Math.round((wasteKg / totalKg) * 100),
      color: '#6A9CA9',
      iconName: 'Trash2',
      primaryContributor: answers.wasteSegregation === 'full_composting' ? 'Composted Organic Waste' : 'Landfill Mixed Waste',
      calculationDetail: wasteDetail,
    },
    {
      category: 'digital',
      label: 'Digital Devices & Cloud',
      amountKg: digitalKg,
      percentage: Math.round((digitalKg / totalKg) * 100),
      color: '#7A9A8B',
      iconName: 'Laptop',
      primaryContributor: `${digitalHours} hrs/day Screen & Cloud computation`,
      calculationDetail: digitalDetail,
    },
  ];

  const sortedSectors = [...sectors].sort((a, b) => b.amountKg - a.amountKg);
  const biggestContributor = sortedSectors[0];

  const leaks = detectCarbonLeaksFromSectors(sectors, answers);
  const biggestOpportunity = leaks[0];

  const personalTargetKg = answers.mode === 'family' ? 30.0 : 18.0;
  const unoptimizedBaselineKg = 23.2; // Demo user's unoptimized initial baseline

  const budget: CarbonBudget = {
    currentKg: totalKg,
    targetKg: personalTargetKg,
    remainingKg: Number(Math.max(0, personalTargetKg - totalKg).toFixed(1)),
    baselineKg: unoptimizedBaselineKg,
    differenceFromBaselineKg: Number((totalKg - unoptimizedBaselineKg).toFixed(1)),
    isUnderBudget: totalKg <= personalTargetKg,
  };

  return {
    todayKg: totalKg,
    personalTargetKg,
    remainingCapacityKg: budget.remainingKg,
    carbonSavedTodayKg: 4.8,
    totalSavedCumulativeKg: 142.5,
    budget,
    sectors,
    biggestContributor,
    biggestOpportunity,
    overallConfidence: 'High',
    dataState: 'ESTIMATED',
    assumptions: [
      'MSEDCL Grid emission factor of 0.71 kg CO₂e/kWh applied for Pune region.',
      'Commute emission assumes average Indian vehicle fuel efficiency (12 km/L petrol).',
      'Food LCA includes farm gate, processing, cold chain, and household preparation.',
      'Personal target is customized based on Pune urban household baseline metrics.',
    ],
  };
}

/**
 * Detects carbon leaks using compassionate, non-shaming phrasing.
 */
export function detectCarbonLeaksFromSectors(sectors: SectorFootprint[], answers: OnboardingAnswers): CarbonLeak[] {
  const leaks: CarbonLeak[] = [];

  const commuteType = answers.commuteType || answers.primaryCommute || 'car_petrol';
  const dailyKm = answers.dailyCommuteKm || answers.commuteDistanceKm || 20;
  const energySource = answers.primaryEnergySource || answers.homeElectricitySource || 'msedcl_grid';
  const monthlyKwh = answers.monthlyElectricityKwh || 240;

  if (commuteType === 'petrol_car' && dailyKm >= 20) {
    leaks.push({
      id: 'leak_solo_commute',
      category: 'transportation',
      title: 'Solo Vehicle Transit Opportunity',
      whatIsHappening: 'Driving solo 40 km daily in Pune traffic emits ~7.7 kg CO₂e per day.',
      whyItMatters: 'Transportation is currently your single largest opportunity for rapid carbon reduction.',
      wastedKgPerDay: 5.2,
      potentialAnnualSavingsKg: 1352,
      severity: 'high',
      frequency: 'Daily commute',
      smallestRealisticImprovement: 'Switch 2 days/week to Pune Metro (Vanaz-Ramwadi line)',
      potentialReductionKg: 5.2,
      confidence: 'High',
      remedyActionId: 'act_pune_metro',
    });
  }

  if (energySource === 'grid_standard' && monthlyKwh >= 240) {
    leaks.push({
      id: 'leak_ac_thermal_loss',
      category: 'energy',
      title: 'Thermostat Cooling Efficiency Opportunity',
      whatIsHappening: 'Air conditioning set to 18°C increases compressor duty cycle by 36%.',
      whyItMatters: 'Cooling at 24°C provides ideal thermal comfort while significantly reducing grid load.',
      wastedKgPerDay: 3.1,
      potentialAnnualSavingsKg: 806,
      severity: 'high',
      frequency: 'Evening hours',
      smallestRealisticImprovement: 'Set AC thermostat to 24°C during peak cooling hours',
      potentialReductionKg: 2.1,
      confidence: 'High',
      remedyActionId: 'act_ac_temperature',
    });
  }

  if (answers.dietaryPreference === 'high_meat' || answers.dietaryPreference === 'balanced') {
    leaks.push({
      id: 'leak_meat_intensity',
      category: 'food',
      title: 'Plant-Rich Meal Diversity Opportunity',
      whatIsHappening: 'High meat frequency requires resource-intensive agricultural supply chains.',
      whyItMatters: 'Incorporating regional plant-based meals diversifies nutrition and lowers footprint.',
      wastedKgPerDay: 1.3,
      potentialAnnualSavingsKg: 338,
      severity: 'medium',
      frequency: 'Weekly meals',
      smallestRealisticImprovement: 'Enjoy 2 regional plant-based meals per week (e.g. Dal Tadka / Pithla)',
      potentialReductionKg: 1.8,
      confidence: 'High',
      remedyActionId: 'act_plant_meal',
    });
  }

  return leaks;
}

/**
 * Recalculates user summary after verifying actions, setting data state to VERIFIED.
 */
export function recalculateWithVerifiedActions(
  baseSummary: UserFootprintSummary,
  verifiedActions: VerifiedUserAction[]
): UserFootprintSummary {
  const verifiedTodaySaved = verifiedActions.reduce((sum, item) => sum + item.impactSavedKg, 0);
  const newSavedToday = Number((4.8 + verifiedTodaySaved).toFixed(1));
  const newNetFootprint = Number(Math.max(0, baseSummary.todayKg - verifiedTodaySaved).toFixed(1));
  const newRemainingCapacity = Number(Math.max(0, baseSummary.personalTargetKg - newNetFootprint).toFixed(1));

  const updatedBudget: CarbonBudget = {
    ...baseSummary.budget,
    currentKg: newNetFootprint,
    remainingKg: newRemainingCapacity,
    differenceFromBaselineKg: Number((newNetFootprint - baseSummary.budget.baselineKg).toFixed(1)),
    isUnderBudget: newNetFootprint <= baseSummary.personalTargetKg,
  };

  return {
    ...baseSummary,
    todayKg: newNetFootprint,
    carbonSavedTodayKg: newSavedToday,
    remainingCapacityKg: newRemainingCapacity,
    budget: updatedBudget,
    totalSavedCumulativeKg: Number((baseSummary.totalSavedCumulativeKg + verifiedTodaySaved).toFixed(1)),
    dataState: verifiedActions.length > 0 ? 'VERIFIED' : 'ESTIMATED',
  };
}
