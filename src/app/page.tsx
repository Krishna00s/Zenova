import React from 'react';
import { HeroSection } from '@/components/home/HeroSection';
import { TruthChapter } from '@/components/home/TruthChapter';
import { DiscoveryChapter } from '@/components/home/DiscoveryChapter';
import { AttentionChapter } from '@/components/home/AttentionChapter';
import { RecognitionChapter } from '@/components/home/RecognitionChapter';
import { LiveExhibition } from '@/components/home/LiveExhibition';
import { ConnectedTeamChapter } from '@/components/home/ConnectedTeamChapter';
import { ProcessSection } from '@/components/home/ProcessSection';
import { DirectContactSection } from '@/components/home/DirectContactSection';

export default function HomePage() {
  return (
    <main className="w-full">
      <link
        rel="preload"
        as="image"
        href="/projects/amrit-palace/desktop-md.webp"
        media="(max-width: 640px)"
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        href="/projects/amrit-palace/desktop.webp"
        media="(min-width: 641px)"
        fetchPriority="high"
      />
      <HeroSection />
      <TruthChapter />
      <DiscoveryChapter />
      <AttentionChapter />
      <RecognitionChapter />
      <LiveExhibition />
      <ConnectedTeamChapter />
      <ProcessSection />
      <DirectContactSection />
    </main>
  );
}
