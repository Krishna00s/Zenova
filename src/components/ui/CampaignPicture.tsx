import React from 'react';

interface CampaignPictureProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
}

/**
 * Responsive Cedar & Roast campaign image: serves 560px `-md.webp` on mobile
 * and full 1080px `.webp` on desktop without blocking initial LCP.
 */
export const CampaignPicture: React.FC<CampaignPictureProps> = ({
  src,
  alt,
  width,
  height,
  className = 'w-full h-full object-cover',
}) => {
  const mobileSrc = src.replace('.webp', '-md.webp');

  return (
    <picture className="block w-full h-full">
      <source media="(min-width: 768px)" srcSet={src} />
      <img
        src={mobileSrc}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        decoding="async"
        fetchPriority="low"
        className={className}
      />
    </picture>
  );
};
