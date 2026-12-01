import AmbientBackdrop from '@/components/dashboard/AmbientBackdrop';
import RoadmapHero from '@/components/roadmap2/RoadmapHero';
import AudienceGrid from '@/components/roadmap2/AudienceGrid';
import FeatureSpotlights from '@/components/roadmap2/FeatureSpotlights';
import PhaseTimeline from '@/components/roadmap2/PhaseTimeline';
import CryptoTrack from '@/components/roadmap2/CryptoTrack';
import DecisionsRisks from '@/components/roadmap2/DecisionsRisks';

export default function Roadmap2() {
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