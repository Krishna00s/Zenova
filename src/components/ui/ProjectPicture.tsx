import React from 'react';

interface ProjectPictureProps {
  desktopSrc: string;
  mediumSrc: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export const ProjectPicture: React.FC<ProjectPictureProps> = ({
  desktopSrc,
  mediumSrc,
  alt,
  className = 'w-full h-full object-cover object-top',
  priority = false,
}) => {
  return (
    <picture className="block w-full h-full">
      <source media="(max-width: 640px)" srcSet={mediumSrc} type="image/webp" />
      <source media="(min-width: 641px)" srcSet={desktopSrc} type="image/webp" />
      <img
        src={desktopSrc}
        alt={alt}
        width={1280}
        height={800}
        fetchPriority={priority ? 'high' : undefined}
        className={className}
        loading={priority ? 'eager' : 'lazy'}
        decoding={priority ? 'sync' : 'async'}
      />
    </picture>
  );
};
