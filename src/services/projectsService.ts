import { SupportedProject } from '../types/impact';

export interface VerifiedProjectDetail extends SupportedProject {
  environmentalWork: string;
  whySelected: string;
  officialSourceUrl: string;
  lastVerifiedDate: string; // ISO date string
  isSimulatedData: boolean; // Always true in demo mode, clearly labeled DEMO DATA / SIMULATED
}

export const VERIFIED_PROJECTS_CATALOG: VerifiedProjectDetail[] = [
  {
    id: 'proj_sahyadri_forest',
    title: 'Sahyadri Western Ghats Native Forestation',
    location: 'Bhor, Pune District, Maharashtra',
    category: 'forestation',
    description: 'Restoring native biodiversity corridors in the Western Ghats UNESCO hotspot through Miyawaki dense afforestation.',
    environmentalWork: 'Planting 45 endemic Western Ghats tree species (Neem, Teak, Mahua) to absorb atmospheric CO₂ and prevent monsoon soil erosion.',
    whySelected: 'Protects critical Western Ghats watershed while providing permanent biomass carbon sequestration.',
    targetCo2ReductionTons: 12000,
    currentCo2ReductionTons: 8450,
    imageUrl: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80',
    partnerOrg: 'Western Ghats Conservation Foundation',
    verificationAudit: 'Third-party satellite canopy audit verified by EarthObservation Labs.',
    officialSourceUrl: 'https://westernghatsconservation.org/sahyadri-canopy',
    lastVerifiedDate: '2026-06-15',
    isSimulatedData: true,
  },
  {
    id: 'proj_mula_mutha_river',
    title: 'Mula-Mutha Riverbank Ecological Buffer',
    location: 'Pune Urban Basin, Maharashtra',
    category: 'water_restoration',
    description: 'Constructing natural wetland filtration zones and vetiver grass embankments to purify urban runoff and store soil carbon.',
    environmentalWork: 'Vetiver grass bio-filtration beds absorbing heavy metals and trapping organic soil carbon along Pune riverbanks.',
    whySelected: 'Directly improves water quality in Pune municipal basin while storing organic soil carbon.',
    targetCo2ReductionTons: 4500,
    currentCo2ReductionTons: 3100,
    imageUrl: 'https://images.unsplash.com/photo-1511497584788-8767611136f6?auto=format&fit=crop&w=800&q=80',
    partnerOrg: 'Jeevandhara Water Commons',
    verificationAudit: 'Water Quality & Biomass Absorption Report verified by CPCB Accredited Auditor.',
    officialSourceUrl: 'https://jeevandhara.org/mula-mutha-buffer',
    lastVerifiedDate: '2026-07-01',
    isSimulatedData: true,
  },
  {
    id: 'proj_solar_microgrid',
    title: 'Rural Deccan Solar Micro-Grid',
    location: 'Purandar, Maharashtra',
    category: 'renewable_energy',
    description: 'Replacing diesel water pump generators with community-owned 50kW solar agricultural micro-grids.',
    environmentalWork: '50kW decentralized solar PV array powering agricultural irrigation pumps, avoiding diesel fuel combustion emissions.',
    whySelected: 'Replaces fossil diesel fuel in rural Deccan agriculture with clean solar energy.',
    targetCo2ReductionTons: 18000,
    currentCo2ReductionTons: 14200,
    imageUrl: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=800&q=80',
    partnerOrg: 'Deccan Clean Power Co-op',
    verificationAudit: 'Smart-meter generation logs verified on India Renewable Energy Exchange.',
    officialSourceUrl: 'https://deccancleanpower.coop/purandar-grid',
    lastVerifiedDate: '2026-07-20',
    isSimulatedData: true,
  },
];

export function getVerifiedProjects(): VerifiedProjectDetail[] {
  return VERIFIED_PROJECTS_CATALOG;
}
