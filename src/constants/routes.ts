export const ROUTES = {
  HOME: '/',
  ABOUT: '/about',
  SERVICES: {
    ROOT: '/services',
    DETAIL: (slug: string) => `/services/${slug}`,
    WEB_DEV: '/services/web-development',
    VIDEO_EDITING: '/services/video-editing',
    AD_CREATION: '/services/ad-creation',
    PAID_PROMOTIONS: '/services/paid-promotions',
    SOCIAL_MEDIA: '/services/social-media',
    DIGITAL_MARKETING: '/services/digital-marketing',
    INFLUENCER_MARKETING: '/services/influencer-marketing',
  },
  WORK: {
    ROOT: '/work',
    CASE_STUDY: (slug: string) => `/work/${slug}`,
  },
  CONTACT: '/contact',
} as const;
