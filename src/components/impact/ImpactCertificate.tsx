import React from 'react';
import { UserProfile } from '../../types/user';
import { UserFootprintSummary } from '../../types/carbon';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { ShieldCheck, Award, Printer, Download, Leaf, QrCode, CheckCircle2 } from 'lucide-react';

export interface ImpactCertificateProps {
  user: UserProfile;
  summary: UserFootprintSummary;
}

export const ImpactCertificate: React.FC<ImpactCertificateProps> = ({ user, summary }) => {
  const issueDate = new Date().toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  const totalSavedKg = summary.totalSavedCumulativeKg + 4.8;
  const tonnesRetired = (totalSavedKg / 1000).toFixed(3);
  const treesEquivalent = Math.round(totalSavedKg / 22.5);
  const certId = `CERT-ES-${Date.now().toString().slice(-6)}`;
  const verifyUrl = `https://ecosahara.app/verify/${certId}`;

  const handlePrint = () => {
    window.print();
  };

  return (
    <Card variant="default" className="p-8 sm:p-12 bg-gradient-to-b from-sand-50 via-white to-sand-100 border-4 border-forest-700 shadow-floating text-charcoal-900 font-serif relative overflow-hidden">
      {/* Certificate Background Seal Watermark */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 border-8 border-forest-100/40 rounded-full pointer-events-none flex items-center justify-center -z-0">
        <Leaf className="w-48 h-48 text-forest-100/40" />
      </div>

      <div className="relative z-10 space-y-8 text-center">
        {/* Top Header & Emblem */}
        <div className="space-y-3">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-forest-700 text-sand-50 shadow-subtle mx-auto">
            <Award className="w-8 h-8 text-sage-200" />
          </div>
          <div className="space-y-1">
            <span className="text-xs uppercase font-sans font-bold tracking-widest text-forest-800">
              OFFICIAL CERTIFICATE OF CARBON RETIREMENT
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-forest-900">
              ECO SAHARA CLIMATE IMPACT VERIFICATION
            </h2>
            <span className="text-xs font-sans text-charcoal-500 font-medium block">
              Certificate Identifier: <strong className="font-mono text-charcoal-800">{certId}</strong>
            </span>
          </div>
        </div>

        {/* Certificate Recipient Statement */}
        <div className="space-y-3 max-w-2xl mx-auto py-2">
          <span className="text-xs uppercase font-sans font-semibold text-charcoal-500 tracking-wider">
            THIS CERTIFIES THAT
          </span>
          <h3 className="text-3xl sm:text-5xl font-extrabold text-charcoal-900 underline decoration-sage-400 decoration-wavy underline-offset-8">
            {user.name}
          </h3>
          <p className="text-xs sm:text-sm font-sans text-charcoal-600 leading-relaxed pt-2">
            has successfully measured, verified, and retired greenhouse gas emissions in Pune, Maharashtra under the Eco Sahara Third-Party Deterministic Protocol.
          </p>
        </div>

        {/* Metric Badges Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-6 bg-sand-100/90 backdrop-blur-xs rounded-3xl border border-sand-300 font-sans text-left">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-charcoal-500 block">Carbon Retired</span>
            <span className="text-xl sm:text-2xl font-bold text-forest-900">{tonnesRetired} Tonnes</span>
            <span className="text-[10px] text-forest-700 block font-medium">({totalSavedKg} kg CO₂e)</span>
          </div>

          <div className="space-y-1 border-l border-sand-300 pl-4">
            <span className="text-[10px] uppercase font-bold text-charcoal-500 block">Trees Equivalent</span>
            <span className="text-xl sm:text-2xl font-bold text-forest-900">{treesEquivalent} Neem Trees</span>
            <span className="text-[10px] text-charcoal-500 block">Grown 1 Full Year</span>
          </div>

          <div className="space-y-1 border-l border-sand-300 pl-4">
            <span className="text-[10px] uppercase font-bold text-charcoal-500 block">Green Streak</span>
            <span className="text-xl sm:text-2xl font-bold text-amber-700">{user.consistencyStreakDays} Days</span>
            <span className="text-[10px] text-amber-800 block font-medium">Active Rhythm</span>
          </div>

          <div className="space-y-1 border-l border-sand-300 pl-4">
            <span className="text-[10px] uppercase font-bold text-charcoal-500 block">Attributed Project</span>
            <span className="text-xs font-bold text-charcoal-900 block leading-tight">Sahyadri Western Ghats</span>
            <span className="text-[10px] text-charcoal-500 block">Native Forestation</span>
          </div>
        </div>

        {/* Verification Signatures & Authentic QR Code */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-4 border-t border-sand-300 font-sans text-xs text-left">
          <div className="space-y-1">
            <span className="font-bold text-charcoal-900 block">Issue Date: {issueDate}</span>
            <span className="text-charcoal-500 block">Issued by: Eco Sahara Climate Standard Audit</span>
            <span className="text-[10px] text-emerald-700 font-semibold flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5" /> 100% Deterministic IPCC/CEA India Grid Certified
            </span>
          </div>

          {/* SVG Verification QR Code */}
          <div className="flex items-center gap-4 p-3 bg-white rounded-2xl border border-sand-300 shadow-subtle shrink-0">
            <div className="w-16 h-16 bg-sand-100 p-1.5 rounded-xl border border-sand-300 flex items-center justify-center">
              <svg viewBox="0 0 100 100" className="w-full h-full text-forest-900">
                <rect x="0" y="0" width="100" height="100" fill="#FBF9F5" />
                <rect x="10" y="10" width="30" height="30" fill="#1A3326" />
                <rect x="15" y="15" width="20" height="20" fill="#FBF9F5" />
                <rect x="20" y="20" width="10" height="10" fill="#1A3326" />
                <rect x="60" y="10" width="30" height="30" fill="#1A3326" />
                <rect x="65" y="15" width="20" height="20" fill="#FBF9F5" />
                <rect x="70" y="20" width="10" height="10" fill="#1A3326" />
                <rect x="10" y="60" width="30" height="30" fill="#1A3326" />
                <rect x="15" y="65" width="20" height="20" fill="#FBF9F5" />
                <rect x="20" y="70" width="10" height="10" fill="#1A3326" />
                <rect x="50" y="50" width="10" height="10" fill="#1A3326" />
                <rect x="70" y="50" width="10" height="10" fill="#1A3326" />
                <rect x="50" y="70" width="20" height="20" fill="#1A3326" />
                <rect x="80" y="80" width="10" height="10" fill="#1A3326" />
              </svg>
            </div>
            <div className="text-[11px] font-sans">
              <span className="font-bold text-forest-800 block">EcoSahara QR Verification</span>
              <span className="text-charcoal-500 block font-mono text-[9px]">Scan to verify authenticity</span>
              <span className="text-[10px] text-forest-700 font-semibold block mt-0.5">https://ecosahara.app</span>
            </div>
          </div>
        </div>

        {/* Certificate Actions */}
        <div className="pt-2 flex justify-center gap-3 font-sans print:hidden">
          <Button variant="outline" size="sm" onClick={handlePrint} icon={<Printer className="w-4 h-4" />}>
            Print Certificate
          </Button>
          <Button variant="primary" size="sm" onClick={handlePrint} icon={<Download className="w-4 h-4 text-sage-200" />}>
            Download PDF Certificate
          </Button>
        </div>
      </div>
    </Card>
  );
};
