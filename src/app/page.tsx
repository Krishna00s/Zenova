import React from 'react';
import { HeroSection } from '@/components/home/HeroSection';
import { CustomerJourneyScene } from '@/components/home/CustomerJourneyScene';
import { WebsiteWalkthroughScene } from '@/components/home/WebsiteWalkthroughScene';
import { SocialFeedScene } from '@/components/home/SocialFeedScene';
import { BrandWorldScene } from '@/components/home/BrandWorldScene';
import { LiveExhibition } from '@/components/home/LiveExhibition';
import { ConnectedTeamChapter } from '@/components/home/ConnectedTeamChapter';
import { DirectContactSection } from '@/components/home/DirectContactSection';

export default function HomePage() {
  return (
    <main className="w-full">
      <link
        rel="preload"
        as="image"
        href="/media/hero-mannequin-color.webp"
        fetchPriority="high"
      />
      <HeroSection />
      <CustomerJourneyScene />
      <WebsiteWalkthroughScene />
      <SocialFeedScene />
      <BrandWorldScene />
      <LiveExhibition />
      <ConnectedTeamChapter />
      <DirectContactSection />
    </main>
  );
}
