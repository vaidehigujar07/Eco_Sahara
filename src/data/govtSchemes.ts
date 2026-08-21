import { GovtScheme } from '../types/impact';

export const GOVT_SCHEMES: GovtScheme[] = [
  {
    id: 'scheme_pm_surya_ghar',
    title: 'PM Surya Ghar: Muft Bijli Yojana',
    provider: 'Ministry of New and Renewable Energy (MNRE), Govt of India',
    region: 'National / All States',
    category: 'energy',
    maxBenefitInr: 78000,
    subsidyPercentage: 60,
    description: 'Central government direct subsidy for residential rooftop solar installation (up to 3kW capacity). Provides 300 units of free monthly electricity.',
    eligibilityCriteria: [
      'Residential house ownership with suitable unshaded roof space.',
      'Active grid electricity connection with MSEDCL / local DISCOM.',
      'Approved grid-tied solar inverter installation.'
    ],
    officialPortalUrl: 'https://pmsuryaghar.gov.in',
    matchScorePct: 94
  },
  {
    id: 'scheme_mh_ev_policy',
    title: 'Maharashtra EV Policy 2026 Direct Rebate',
    provider: 'Environment & Climate Change Department, Govt of Maharashtra',
    region: 'Maharashtra',
    category: 'transport',
    maxBenefitInr: 25000,
    subsidyPercentage: 15,
    description: 'Road tax waiver and direct bank transfer incentive for purchasing registered two-wheeler or four-wheeler electric vehicles in Maharashtra.',
    eligibilityCriteria: [
      'Resident of Maharashtra state with valid Aadhaar.',
      'Purchase of ARAI-certified high-speed electric vehicle.',
      'Scrapping of 10+ year old petrol vehicle provides extra ₹5,000 bonus.'
    ],
    officialPortalUrl: 'https://mahavitaran.in/ev',
    matchScorePct: 88
  },
  {
    id: 'scheme_pmc_rainwater',
    title: 'PMC Property Tax Rebate for Rainwater Harvesting & Composting',
    provider: 'Pune Municipal Corporation (PMC)',
    region: 'Pune City',
    category: 'water',
    maxBenefitInr: 12000,
    subsidyPercentage: 10,
    description: '10% annual rebate on PMC municipal property tax for residential societies and homeowners implementing active rainwater harvesting and wet waste composting.',
    eligibilityCriteria: [
      'Property located within PMC municipal limit (e.g. Kothrud, Baner, Viman Nagar).',
      'Functional rainwater recharge pit certified by PMC engineer.',
      'On-site wet waste processing pit or bio-digester.'
    ],
    officialPortalUrl: 'https://pmc.gov.in/en/tax-rebate',
    matchScorePct: 91
  }
];
