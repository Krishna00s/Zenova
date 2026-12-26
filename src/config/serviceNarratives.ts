/**
 * Zenova Enterprises — Business-Outcome Narratives for Service Detail Pages
 *
 * Grounded in honest scope: never fabricates SEO rankings, ROAS, or guaranteed reach.
 */

export type ServiceVisualType =
  | 'live-websites'
  | 'search-profile'
  | 'video-craft'
  | 'ad-anatomy'
  | 'campaign-pacing'
  | 'social-rhythm'
  | 'creator-fit';

export interface ServiceNarrative {
  problem: string;
  whyItMatters: string;
  solutionSummary: string;
  visualType: ServiceVisualType;
  visualLabel: string;
  connectedSlugs: string[];
}

export const SERVICE_NARRATIVES: Record<string, ServiceNarrative> = {
  'web-development': {
    problem:
      'Many businesses either have no website at all or rely on slow, generic templates that look identical to every competitor and make it difficult for mobile visitors to find basic details.',
    whyItMatters:
      'Your website is often the first place a serious customer checks before calling or visiting. When pages load slowly, look dated, or hide your contact options, potential enquiries quietly leave.',
    solutionSummary:
      'A custom-built website structured around what your customer needs first: clear positioning, fast mobile loading, clean layout hierarchy, and one-tap WhatsApp, phone, or email actions.',
    visualType: 'live-websites',
    visualLabel: 'Actual Websites Built & Deployed by Zenova',
    connectedSlugs: ['digital-marketing', 'ad-creation'],
  },
  'video-editing': {
    problem:
      'Shaky phone videos or rushed edits with noisy sound get scrolled past in seconds, before anyone sees what makes your business worth visiting.',
    whyItMatters:
      'People watch short videos every day before they ever visit a shop or book a service. Clean editing turns everyday footage into stories people actually finish watching.',
    solutionSummary:
      'Short reels, product showcases, and brand videos edited with an attention-grabbing opening, clear sound, readable captions, and clean color.',
    visualType: 'video-craft',
    visualLabel: 'How We Edit Videos',
    connectedSlugs: ['social-media', 'ad-creation'],
  },
  'ad-creation': {
    problem:
      'Paying to boost a cluttered flyer or a boring post wastes your money because people scroll straight past it.',
    whyItMatters:
      'Good ads make people stop and understand what you offer in two seconds. Clear headlines and honest visuals give every rupee of ad spend a real chance to work.',
    solutionSummary:
      'Clean photo and video ads built around one clear message, strong visuals, and an easy next step for customers.',
    visualType: 'ad-anatomy',
    visualLabel: 'Example Ad & Messaging Layout',
    connectedSlugs: ['paid-promotions', 'video-editing'],
  },
  'paid-promotions': {
    problem:
      'Running ads without choosing the right local area, audience, or page to send people to brings clicks from the wrong places and leaves you guessing.',
    whyItMatters:
      'Paid ads should show your business to people in your actual area who need what you sell — and send them straight to your website or WhatsApp.',
    solutionSummary:
      'Smart Meta and Google ad setup, local area targeting, careful daily budgets, and plain-English updates on how the campaign is doing.',
    visualType: 'campaign-pacing',
    visualLabel: 'How an Ad Reaches Your Customer',
    connectedSlugs: ['ad-creation', 'web-development'],
  },
  'social-media': {
    problem:
      'Going weeks without posting, outdated page bios, and mismatched designs make a busy, active business look closed when customers check Instagram.',
    whyItMatters:
      'People check your Instagram or LinkedIn to see if your business is active, real, and worth trusting. Steady, good-looking posts keep your name familiar.',
    solutionSummary:
      'Regular weekly posts, tidy profile highlights, matching graphics, and clear captions that reflect the real work you do.',
    visualType: 'social-rhythm',
    visualLabel: 'Illustrative Profile & Weekly Post Example',
    connectedSlugs: ['video-editing', 'digital-marketing'],
  },
  'digital-marketing': {
    problem:
      'Having a website, an Instagram page, and a Google listing that do not match — or show different phone numbers and missing details — confuses both Google and your customers.',
    whyItMatters:
      'Customers check Google, your website, and your social pages before reaching out. When all of them match and look clear, people find you faster and trust you sooner.',
    solutionSummary:
      'A full checkup of your online presence, Google Business Profile setup, local search improvements, and clear branding that brings customers straight to your door or phone.',
    visualType: 'search-profile',
    visualLabel: 'Illustrative Google Search & Listing Comparison (Not Live Rankings)',
    connectedSlugs: ['web-development', 'social-media'],
  },
  'influencer-marketing': {
    problem:
      'Paying random influencers just because they have a high follower count often brings views from people outside your city who never buy.',
    whyItMatters:
      'People trust local creators whose style, city, and audience already match the customers you want to reach.',
    solutionSummary:
      'Finding local and niche creators who fit your business, handling the outreach and clear briefs, and reviewing every post before it goes live.',
    visualType: 'creator-fit',
    visualLabel: 'How Creator Collaborations Work',
    connectedSlugs: ['video-editing', 'paid-promotions'],
  },
};
