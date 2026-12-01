import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Lock } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import AmbientBackdrop from '@/components/dashboard/AmbientBackdrop';
import RoadmapHero from '@/components/roadmap2/RoadmapHero';
import AudienceGrid from '@/components/roadmap2/AudienceGrid';
import FeatureSpotlights from '@/components/roadmap2/FeatureSpotlights';
import PhaseTimeline from '@/components/roadmap2/PhaseTimeline';
import CryptoTrack from '@/components/roadmap2/CryptoTrack';
import DecisionsRisks from '@/components/roadmap2/DecisionsRisks';

export default function Roadmap2() {
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    base44.auth.me()
      .then((u) => setStatus(u?.role === 'admin' ? 'admin' : 'denied'))
      .catch(() => setStatus('denied'));
  }, []);

  if (status === 'loading') {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black">
        <div className="w-8 h-8 border-4 border-white/10 border-t-[#2EFD7A] rounded-full animate-spin" />
      </div>
    );
  }

  if (status === 'denied') {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen bg-black px-6 text-center">
        <Lock className="w-8 h-8 text-white/40 mb-4" />
        <p className="text-white text-xl font-bold">Admin access only</p>
        <p className="text-white/50 text-sm mt-2 max-w-sm">The Baseline 2.0 roadmap is reserved for app admins.</p>
        <Link to="/dashboard" className="mt-6 px-5 py-2.5 rounded-full bg-[#2EFD7A] text-black text-sm font-semibold">Back to dashboard</Link>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-black px-4 md:px-10 py-12 overflow-hidden">
      <AmbientBackdrop />
      <div className="relative z-10 max-w-5xl mx-auto space-y-20">
        <RoadmapHero />
        <AudienceGrid />
        <FeatureSpotlights />
        <PhaseTimeline />
        <CryptoTrack />
        <DecisionsRisks />
      </div>
    </div>
  );
}