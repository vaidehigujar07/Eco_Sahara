export interface EnvironmentalAvatar {
  id: string;
  name: string;
  species: string;
  category: 'flora' | 'fauna' | 'element';
  description: string;
  colorBg: string;
  colorBorder: string;
  colorText: string;
  iconSymbol: string; // Emoji / Symbol representation
}

export const ENVIRONMENTAL_AVATARS: EnvironmentalAvatar[] = [
  {
    id: 'avatar_neem',
    name: 'Sahyadri Neem',
    species: 'Azadirachta indica',
    category: 'flora',
    description: 'Resilient native evergreen purifying ambient urban air.',
    colorBg: 'bg-forest-100',
    colorBorder: 'border-forest-400',
    colorText: 'text-forest-800',
    iconSymbol: '🌿',
  },
  {
    id: 'avatar_leopard',
    name: 'Western Ghats Leopard',
    species: 'Panthera pardus fusca',
    category: 'fauna',
    description: 'Apex guardian of Deccan forest biodiversity corridors.',
    colorBg: 'bg-earth-100',
    colorBorder: 'border-earth-400',
    colorText: 'text-earth-800',
    iconSymbol: '🐆',
  },
  {
    id: 'avatar_lotus',
    name: 'Deccan Solar Lotus',
    species: 'Nelumbo nucifera',
    category: 'element',
    description: 'Bio-inspired solar water purifier thriving in restored wetlands.',
    colorBg: 'bg-sage-100',
    colorBorder: 'border-sage-400',
    colorText: 'text-forest-900',
    iconSymbol: '🪷',
  },
  {
    id: 'avatar_falcon',
    name: 'Solar Falcon',
    species: 'Falco peregrinus',
    category: 'fauna',
    description: 'High-altitude scout tracking atmospheric carbon density.',
    colorBg: 'bg-amber-100',
    colorBorder: 'border-amber-400',
    colorText: 'text-amber-900',
    iconSymbol: '🦅',
  },
  {
    id: 'avatar_banyan',
    name: 'Banyan Guardian',
    species: 'Ficus benghalensis',
    category: 'flora',
    description: 'Ancient deep-rooted tree storing long-term biomass carbon.',
    colorBg: 'bg-emerald-100',
    colorBorder: 'border-emerald-400',
    colorText: 'text-emerald-900',
    iconSymbol: '🌳',
  },
  {
    id: 'avatar_heron',
    name: 'Wetland Heron',
    species: 'Ardea cinerea',
    category: 'fauna',
    description: 'Riverbank ecological indicator monitoring urban water cleanliness.',
    colorBg: 'bg-water-100',
    colorBorder: 'border-water-400',
    colorText: 'text-water-900',
    iconSymbol: '🦩',
  },
];
