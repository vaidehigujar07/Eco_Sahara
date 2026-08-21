import React from 'react';
import { useEco } from '../context/EcoContext';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { SectionHeader } from '../components/ui/SectionHeader';
import { CarbonValue } from '../components/ui/CarbonValue';
import {
  Leaf,
  Compass,
  ArrowRight,
  ShieldCheck,
  TreePine,
  MapPin,
  Users,
  Award,
  Zap,
  TrendingDown,
  ChevronRight,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import { SUPPORTED_PROJECTS } from '../data/projectsCatalog';
import { GOVT_SCHEMES } from '../data/govtSchemes';

export const LandingPage: React.FC = () => {
  const { setCurrentPage, summary } = useEco();

  return (
    <div className="space-y-24 pb-16">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-8 pb-16 sm:pt-16 sm:pb-24">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-sage-200/40 rounded-full blur-3xl -z-10" />
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-sand-300/40 rounded-full blur-3xl -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Copy Column */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-forest-100/80 border border-forest-200 text-forest-900 text-xs font-semibold">
                <Leaf className="w-3.5 h-3.5 text-forest-700" />
                <span>Deterministic Climate Intelligence Platform</span>
              </div>

              <h1 className="text-4xl sm:text-6xl font-serif font-extrabold text-charcoal-900 leading-[1.1] tracking-tight">
                Your choices leave a footprint.{' '}
                <span className="text-forest-700 underline decoration-sage-300 decoration-wavy underline-offset-8">
                  Make yours lighter.
                </span>
              </h1>

              <p className="text-lg sm:text-xl text-charcoal-600 font-sans leading-relaxed max-w-2xl">
                Understand your everyday carbon impact, take realistic steps to reduce it, verify your actions, and see where your environmental effort goes.
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={() => setCurrentPage('onboarding')}
                  icon={<ArrowRight className="w-5 h-5 text-sage-200" />}
                  iconPosition="right"
                >
                  START MY CARBON JOURNEY
                </Button>

                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => setCurrentPage('ecoroute')}
                  icon={<Compass className="w-5 h-5 text-forest-700" />}
                >
                  EXPLORE ECOROUTE
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="pt-6 border-t border-sand-300/80 flex flex-wrap items-center gap-6 text-xs text-charcoal-500 font-medium">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-700" /> Pure IPCC/DEFRA Science
                </span>
                <span className="flex items-center gap-1.5">
                  <Lock className="w-4 h-4 text-forest-700" /> No Fake Points or Crypto
                </span>
                <span className="flex items-center gap-1.5">
                  <TreePine className="w-4 h-4 text-earth-500" /> Verified Garden Ecosystem
                </span>
              </div>
            </div>

            {/* Right Hero Visual Card */}
            <div className="lg:col-span-5">
              <Card variant="default" className="p-6 bg-white/90 backdrop-blur-sm border-2 border-forest-200/80 shadow-floating space-y-6">
                <div className="flex items-center justify-between border-b border-sand-200 pb-4">
                  <div>
                    <span className="text-[10px] uppercase font-bold text-charcoal-400 block">Pune Baseline Demo</span>
                    <h3 className="text-lg font-serif font-bold text-charcoal-900">Aarav's Daily Footprint</h3>
                  </div>
                  <Badge variant="forest" size="sm">
                    Top 20% in Pune
                  </Badge>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-sand-50 rounded-2xl border border-sand-200">
                    <span className="text-xs font-semibold text-charcoal-500 block">Today's Footprint</span>
                    <CarbonValue valueKg={summary.todayKg} size="lg" />
                    <span className="text-[10px] text-charcoal-500 mt-1 block">Target: 30.0 kg CO₂e</span>
                  </div>

                  <div className="p-4 bg-forest-50 rounded-2xl border border-forest-200">
                    <span className="text-xs font-semibold text-forest-800 block">Verified Saved</span>
                    <CarbonValue valueKg={summary.carbonSavedTodayKg} size="lg" />
                    <span className="text-[10px] text-forest-700 mt-1 block">Garden Level 3 Sanctuary</span>
                  </div>
                </div>

                <div className="p-4 bg-sand-100/70 rounded-2xl space-y-2 border border-sand-300/70">
                  <div className="flex items-center justify-between text-xs font-semibold text-charcoal-700">
                    <span>Biggest Contributor</span>
                    <span className="text-earth-600 font-bold">{summary.biggestContributor.label} ({summary.biggestContributor.amountKg} kg)</span>
                  </div>
                  <div className="w-full bg-sand-200 h-2 rounded-full overflow-hidden">
                    <div className="bg-forest-700 h-full w-[42%]" />
                  </div>
                </div>

                <Button
                  variant="secondary"
                  size="md"
                  fullWidth
                  onClick={() => setCurrentPage('dashboard')}
                  icon={<ChevronRight className="w-4 h-4 text-forest-800" />}
                  iconPosition="right"
                >
                  View Live Dashboard Preview
                </Button>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* CORE JOURNEY FLOW SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="The Core Journey"
          title="How Eco Sahara Transforms Intent into Verified Progress"
          subtitle="A structured 8-step flow designed to empower human climate action without fake gamification."
          align="center"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { step: '01', title: 'MEASURE', desc: 'Conversational baseline assessment for home, travel & diet.' },
            { step: '02', title: 'UNDERSTAND', desc: 'Identify primary footprint contributors & carbon leaks.' },
            { step: '03', title: 'ACT', desc: 'Select realistic micro-actions tailored to your lifestyle.' },
            { step: '04', title: 'VERIFY', desc: 'Multi-signal proof audits for zero-speculation verification.' },
            { step: '05', title: 'SEE IMPACT', desc: 'Expose exact carbon equivalents (Trees, Meals, Driving km).' },
            { step: '06', title: 'BUILD CONSISTENCY', desc: 'Track your Environmental Rhythm over 30d, 90d, and 365d.' },
            { step: '07', title: 'GROW MY GARDEN', desc: 'Evolve your digital sanctuary level by level with verified savings.' },
            { step: '08', title: 'CONNECT TO WORK', desc: 'Map verified CO₂e saved directly to Western Ghats native forestation.' },
          ].map((item, idx) => (
            <Card key={idx} variant="flat" className="p-5 space-y-2 border-t-4 border-t-forest-600 hover:border-forest-700">
              <span className="text-xs font-extrabold text-forest-600 uppercase font-sans tracking-widest">{item.step}</span>
              <h4 className="text-base font-serif font-bold text-charcoal-900">{item.title}</h4>
              <p className="text-xs text-charcoal-600 leading-relaxed">{item.desc}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* CARBON LEAKS & MICRO-ACTIONS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <Badge variant="earth" size="md">
              Carbon Leak Detector
            </Badge>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-charcoal-900 leading-tight">
              Stop invisible carbon waste before it accumulates.
            </h2>
            <p className="text-base text-charcoal-600 leading-relaxed font-sans">
              Most households leak 3.0 to 7.5 kg CO₂e every single day through inefficient commute routes, misconfigured HVAC thermostats, and unsegregated landfill waste. Eco Sahara detects these leaks automatically and recommends high-impact remedies.
            </p>

            <div className="space-y-3">
              {[
                'Solo commute leak: 40 km petrol drive emits 7.7 kg CO₂e vs 0.52 kg on Pune Metro.',
                'HVAC thermal leak: Setting AC to 24°C instead of 18°C saves 2.1 kg CO₂e/day.',
                'Landfill methane leak: Home composting organic waste prevents potent greenhouse emissions.',
              ].map((text, i) => (
                <div key={i} className="flex items-start gap-3 text-sm text-charcoal-700 font-medium">
                  <CheckCircle2 className="w-5 h-5 text-forest-600 shrink-0 mt-0.5" />
                  <span>{text}</span>
                </div>
              ))}
            </div>

            <Button
              variant="earth"
              size="md"
              onClick={() => setCurrentPage('footprint')}
              icon={<ArrowRight className="w-4 h-4 text-sand-50" />}
              iconPosition="right"
            >
              INSPECT YOUR CARBON LEAKS
            </Button>
          </div>

          <div className="space-y-4">
            <Card variant="default" className="p-6 border-l-4 border-l-earth-500">
              <span className="text-xs font-bold uppercase tracking-wider text-earth-700 block mb-1">Primary Opportunity Area</span>
              <h4 className="text-lg font-serif font-bold text-charcoal-900">Solo Car Commute in Pune Traffic</h4>
              <p className="text-xs text-charcoal-600 mt-1">Leaking 5.2 kg CO₂e/day • Potential annual savings: 1,352 kg CO₂e</p>
              <div className="mt-4 pt-3 border-t border-sand-200 flex justify-between items-center">
                <span className="text-xs font-bold text-forest-700">Remedy: Pune Metro Transit</span>
                <Button variant="outline" size="sm" onClick={() => setCurrentPage('ecoroute')}>
                  Plug Leak via EcoRoute
                </Button>
              </div>
            </Card>

            <Card variant="default" className="p-6 border-l-4 border-l-sage-500">
              <span className="text-xs font-bold uppercase tracking-wider text-sage-700 block mb-1">Cooling Opportunity</span>
              <h4 className="text-lg font-serif font-bold text-charcoal-900">Air Conditioner Thermostat at 18°C</h4>
              <p className="text-xs text-charcoal-600 mt-1">Leaking 3.1 kg CO₂e/day • Potential annual savings: 806 kg CO₂e</p>
              <div className="mt-4 pt-3 border-t border-sand-200 flex justify-between items-center">
                <span className="text-xs font-bold text-forest-700">Remedy: Set Thermostat to 24°C</span>
                <Button variant="outline" size="sm" onClick={() => setCurrentPage('actions')}>
                  Log Thermostat Action
                </Button>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* MY GARDEN PREVIEW */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-4xl bg-gradient-to-br from-forest-900 via-forest-800 to-charcoal-900 text-sand-50 space-y-8">
          <div className="max-w-3xl space-y-4">
            <Badge variant="sage" size="md">
              Visual Ecosystem Metaphor
            </Badge>
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-white tracking-tight">
              Watch your desert transform into a thriving sanctuary.
            </h2>
            <p className="text-sand-300 text-base sm:text-lg leading-relaxed">
              No fake coins or gamified points. Every verified action directly nourishes your digital garden, unlocking native Indian flora such as the Sahyadri Neem Tree, Clumping Bamboo, and Wetland Lotus.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
            <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 space-y-2">
              <span className="text-xs font-semibold text-sage-300 uppercase block">Soil Health</span>
              <span className="text-2xl font-serif font-bold text-white">Nourished Humus</span>
              <p className="text-xs text-sand-300">Rich organic carbon retention in Pune microclimate.</p>
            </div>

            <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 space-y-2">
              <span className="text-xs font-semibold text-sage-300 uppercase block">Biodiversity Index</span>
              <span className="text-2xl font-serif font-bold text-white">82% Sanctuary</span>
              <p className="text-xs text-sand-300">Native flora attracting monsoonal pollinators.</p>
            </div>

            <div className="p-5 rounded-2xl bg-white/10 backdrop-blur-md border border-white/15 space-y-2">
              <span className="text-xs font-semibold text-sage-300 uppercase block">CO₂ Absorption</span>
              <span className="text-2xl font-serif font-bold text-white">142.5 kg CO₂e</span>
              <p className="text-xs text-sand-300">Cumulative verified reduction logged to date.</p>
            </div>
          </div>

          <div className="pt-4">
            <Button
              variant="secondary"
              size="lg"
              onClick={() => setCurrentPage('garden')}
              icon={<TreePine className="w-5 h-5 text-forest-900" />}
            >
              VISIT MY GARDEN SANCTUARY
            </Button>
          </div>
        </div>
      </section>

      {/* WHERE YOUR IMPACT GOES & IMPACT RANK */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <SectionHeader
          eyebrow="Transparent Ledger"
          title="Where Your Environmental Effort Goes"
          subtitle="Real local climate projects in Maharashtra verified by third-party satellite and biomass audits."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SUPPORTED_PROJECTS.map(proj => (
            <Card key={proj.id} variant="default" className="p-0 overflow-hidden flex flex-col justify-between">
              <div className="h-48 overflow-hidden relative">
                <img src={proj.imageUrl} alt={proj.title} className="w-full h-full object-cover" />
                <div className="absolute top-3 left-3">
                  <Badge variant="forest" size="sm">
                    {proj.category.replace('_', ' ')}
                  </Badge>
                </div>
              </div>
              <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="text-lg font-serif font-bold text-charcoal-900">{proj.title}</h4>
                  <span className="text-xs text-charcoal-500 block font-medium mt-0.5">{proj.location}</span>
                  <p className="text-xs text-charcoal-600 mt-2 leading-relaxed">{proj.description}</p>
                </div>

                <div className="pt-4 border-t border-sand-200 space-y-2">
                  <div className="flex justify-between text-xs font-bold text-charcoal-800">
                    <span>Verified Carbon Reduction</span>
                    <span>{proj.currentCo2ReductionTons} / {proj.targetCo2ReductionTons} Tons</span>
                  </div>
                  <div className="w-full bg-sand-200 h-2 rounded-full overflow-hidden">
                    <div
                      className="bg-forest-600 h-full rounded-full"
                      style={{ width: `${Math.round((proj.currentCo2ReductionTons / proj.targetCo2ReductionTons) * 100)}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-charcoal-500 italic block">{proj.verificationAudit}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* FINAL CTA SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card variant="default" className="p-10 sm:p-16 text-center bg-sand-200/60 border-2 border-forest-300/80 space-y-6">
          <div className="max-w-2xl mx-auto space-y-4">
            <h2 className="text-3xl sm:text-5xl font-serif font-bold text-charcoal-900">
              Ready to make your choices lighter?
            </h2>
            <p className="text-base sm:text-lg text-charcoal-600 font-sans">
              Join Aarav and thousands of households across Pune building verified consistency and nourishing native ecosystems.
            </p>
            <div className="pt-4 flex justify-center">
              <Button
                variant="primary"
                size="lg"
                onClick={() => setCurrentPage('onboarding')}
                icon={<ArrowRight className="w-5 h-5 text-sage-200" />}
                iconPosition="right"
              >
                START MY CARBON JOURNEY
              </Button>
            </div>
          </div>
        </Card>
      </section>
    </div>
  );
};
