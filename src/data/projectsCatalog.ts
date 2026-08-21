import { SupportedProject } from '../types/impact';

export const SUPPORTED_PROJECTS: SupportedProject[] = [
  {
    id: 'proj_sahyadri_forest',
    title: 'Sahyadri Western Ghats Native Forestation',
    location: 'Bhor, Pune District, Maharashtra',
    category: 'forestation',
    description: 'Restoring native biodiversity corridors in the Western Ghats UNESCO hotspot through Miyawaki dense afforestation.',
    targetCo2ReductionTons: 12000,
    currentCo2ReductionTons: 8450,
    imageUrl: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80',
    partnerOrg: 'Western Ghats Conservation Foundation',
    verificationAudit: 'Third-party satellite canopy audit verified by EarthObservation Labs (June 2026).'
  },
  {
    id: 'proj_mula_mutha_river',
    title: 'Mula-Mutha Riverbank Ecological Buffer',
    location: 'Pune Urban Basin, Maharashtra',
    category: 'water_restoration',
    description: 'Constructing natural wetland filtration zones and vetiver grass embankments to purify urban runoff and store soil carbon.',
    targetCo2ReductionTons: 4500,
    currentCo2ReductionTons: 3100,
    imageUrl: 'https://images.unsplash.com/photo-1511497584788-8767611136f6?auto=format&fit=crop&w=800&q=80',
    partnerOrg: 'Jeevandhara Water Commons',
    verificationAudit: 'Water Quality & Biomass Absorption Report verified by CPCB Accredited Auditor.'
  },
  {
    id: 'proj_solar_microgrid',
    title: 'Rural Deccan Solar Micro-Grid',
    location: 'Purandar, Maharashtra',
    category: 'renewable_energy',
    description: 'Replacing diesel water pump generators with community-owned 50kW solar agricultural micro-grids.',
    targetCo2ReductionTons: 18000,
    currentCo2ReductionTons: 14200,
    imageUrl: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=800&q=80',
    partnerOrg: 'Deccan Clean Power Co-op',
    verificationAudit: 'Smart-meter generation logs verified on India Renewable Energy Exchange.'
  }
];
