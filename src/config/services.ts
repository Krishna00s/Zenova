/**
 * Zenova Enterprises — 7 Core Service Verticals
 */

import { ROUTES } from '../constants/routes';
import { getWhatsAppUrl } from './contact';

export interface ServiceItem {
  id: string;
  order: string;
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  category: 'Web' | 'Content' | 'Creative' | 'Growth';
  description: string;
  whoItIsFor: string;
  deliverables: string[];
  route: string;
  whatsappMessage: string;
  whatsappUrl: string;
}

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'web-development',
    order: '01',
    slug: 'web-development',
    title: 'Web Development',
    shortTitle: 'Websites',
    tagline: 'We build websites that look distinct, load fast, and earn trust.',
    category: 'Web',
    description:
      'We design and build custom websites for businesses that have outgrown generic templates. Clear layout, sharp typography, fast loading on mobile and desktop, and straightforward ways for customers to reach you.',
    whoItIsFor: 'Business owners who want a credible, modern website built from scratch rather than a generic template.',
    deliverables: [
      'Custom business websites and landing pages',
      'Mobile-first responsive design',
      'Clean Google search setup and fast page loading',
      'Clear buttons for WhatsApp, phone calls, and email',
    ],
    route: ROUTES.SERVICES.WEB_DEV,
    whatsappMessage: "Hi Zenova, I'd like to talk about building a website for my business.",
    whatsappUrl: getWhatsAppUrl("Hi Zenova, I'd like to talk about building a website for my business."),
  },
  {
    id: 'video-editing',
    order: '02',
    slug: 'video-editing',
    title: 'Video & Content Creation',
    shortTitle: 'Videos',
    tagline: 'We make videos with clear storytelling, clean sound, and sharp visuals.',
    category: 'Content',
    description:
      'From short vertical reels to brand introductions and product showcases, we edit video content that holds attention and explains what you offer clearly.',
    whoItIsFor: 'Business owners and brands who want polished reels, shorts, and product videos without dealing with bloated production crews.',
    deliverables: [
      'Short-form reels for Instagram and YouTube Shorts',
      'Brand introduction and product showcase edits',
      'Clean audio balancing, music, and readable captions',
      'Color grading and smooth transitions',
    ],
    route: ROUTES.SERVICES.VIDEO_EDITING,
    whatsappMessage: "Hi Zenova, I'm looking for video editing and content creation.",
    whatsappUrl: getWhatsAppUrl("Hi Zenova, I'm looking for video editing and content creation."),
  },
  {
    id: 'ad-creation',
    order: '03',
    slug: 'ad-creation',
    title: 'Creative & Advertising',
    shortTitle: 'Ads & Creative',
    tagline: 'We design ads that stop the scroll and speak to real customers.',
    category: 'Creative',
    description:
      'Good advertising starts with clear creative. We write plain-spoken ad copy and produce static and video ad assets designed to make people stop, understand your offer, and take action.',
    whoItIsFor: 'Businesses running or preparing to run paid ads that need sharper visuals and clearer messaging.',
    deliverables: [
      'Video and static ad creative for Meta and Google',
      'Scroll-stopping opening hooks and clear headlines',
      'Multiple creative variations for testing',
      'Consistent visual identity across ad formats',
    ],
    route: ROUTES.SERVICES.AD_CREATION,
    whatsappMessage: "Hi Zenova, I want to create better ads for my business.",
    whatsappUrl: getWhatsAppUrl("Hi Zenova, I want to create better ads for my business."),
  },
  {
    id: 'paid-promotions',
    order: '04',
    slug: 'paid-promotions',
    title: 'Paid Promotions & Campaigns',
    shortTitle: 'Paid Promotions',
    tagline: 'Run better ads that put your business in front of the right people.',
    category: 'Growth',
    description:
      'We set up, manage, and refine paid ad campaigns on Meta and Google so your budget reaches people who are actually looking for what you sell.',
    whoItIsFor: 'Local and online businesses ready to reach new customers through structured paid campaigns.',
    deliverables: [
      'Campaign setup and audience targeting',
      'Daily budget control and regular performance checks',
      'Search and social ad placement management',
      'Plain-English updates on what is working',
    ],
    route: ROUTES.SERVICES.PAID_PROMOTIONS,
    whatsappMessage: "Hi Zenova, I'd like help running paid promotion campaigns.",
    whatsappUrl: getWhatsAppUrl("Hi Zenova, I'd like help running paid promotion campaigns."),
  },
  {
    id: 'social-media',
    order: '05',
    slug: 'social-media',
    title: 'Social Media Management',
    shortTitle: 'Social Media',
    tagline: 'Show your work consistently with a calm, credible social presence.',
    category: 'Content',
    description:
      'We plan, design, and publish regular posts so your business profiles stay active, organized, and trustworthy whenever a potential customer checks you out.',
    whoItIsFor: 'Business owners who do not have time to plan posts, write captions, and keep their social channels active.',
    deliverables: [
      'Monthly content calendar and posting schedule',
      'Graphic design and straightforward caption writing',
      'Profile bio and highlight organization',
      'Consistent publishing across key platforms',
    ],
    route: ROUTES.SERVICES.SOCIAL_MEDIA,
    whatsappMessage: "Hi Zenova, I need help managing my business social media.",
    whatsappUrl: getWhatsAppUrl("Hi Zenova, I need help managing my business social media."),
  },
  {
    id: 'digital-marketing',
    order: '06',
    slug: 'digital-marketing',
    title: 'Digital Marketing & Brand Growth',
    shortTitle: 'Brand Growth',
    tagline: 'Build a brand people remember across search, web, and social.',
    category: 'Growth',
    description:
      'We connect your website, local search visibility, and content so people can find you easily, understand your value quickly, and feel confident reaching out.',
    whoItIsFor: 'Growing businesses looking for practical guidance on how their website, branding, and outreach fit together.',
    deliverables: [
      'Review of your current online presence and an action plan',
      'Local search & Google Business Profile setup',
      'Clearer brand messaging and consistent visuals',
      'Making it simpler for visitors to reach you',
    ],
    route: ROUTES.SERVICES.DIGITAL_MARKETING,
    whatsappMessage: "Hi Zenova, I want to discuss growing my business online.",
    whatsappUrl: getWhatsAppUrl("Hi Zenova, I want to discuss growing my business online."),
  },
  {
    id: 'influencer-marketing',
    order: '07',
    slug: 'influencer-marketing',
    title: 'Influencer Marketing',
    shortTitle: 'Influencers',
    tagline: 'Grow your audience by partnering with creators people already trust.',
    category: 'Growth',
    description:
      'We help identify relevant local and niche creators, coordinate outreach and briefs, and manage collaborations so your product is introduced naturally.',
    whoItIsFor: 'Consumer brands, hospitality venues, and retail stores looking to reach new local or niche audiences.',
    deliverables: [
      'Creator discovery and audience fit review',
      'Outreach, coordination, and clear content briefs',
      'Deliverable review before publishing',
      'Campaign tracking and relationship handling',
    ],
    route: ROUTES.SERVICES.INFLUENCER_MARKETING,
    whatsappMessage: "Hi Zenova, I'd like to explore creator collaborations for my brand.",
    whatsappUrl: getWhatsAppUrl("Hi Zenova, I'd like to explore creator collaborations for my brand."),
  },
];

export const SERVICES = SERVICES_LIST;

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES_LIST.find((s) => s.slug === slug);
}
