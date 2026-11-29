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
      'Raw phone footage or rushed edits with muffled audio and unclear pacing get scrolled past within seconds, failing to explain what makes your business worth paying attention to.',
    whyItMatters:
      'People watch short-form video daily before they ever visit a store or book a service. Clear editing turns everyday footage into focused visual stories that hold attention.',
    solutionSummary:
      'Structured short-form reels, product showcases, and brand introductions with intentional opening hooks, clean audio balancing, readable captions, and steady color grading.',
    visualType: 'video-craft',
    visualLabel: 'Studio Production & Editing Workflow',
    connectedSlugs: ['social-media', 'ad-creation'],
  },
  'ad-creation': {
    problem:
      'Paying to boost generic flyers or cluttered graphics wastes budget because people scroll straight past ads that do not immediately speak to their need.',
    whyItMatters:
      'Creative quality determines whether someone pauses to read your offer. Clear headlines, strong visual framing, and honest messaging give every rupee of ad spend a better chance to work.',
    solutionSummary:
      'Focused static and video ad creative built around a clear hook, a straightforward explanation of your offer, and an unmistakable next step.',
    visualType: 'ad-anatomy',
    visualLabel: 'Illustrative Creative & Messaging Structure',
    connectedSlugs: ['paid-promotions', 'video-editing'],
  },
  'paid-promotions': {
    problem:
      'Running ads without audience structure, proper landing destinations, or regular pacing checks leads to clicks from the wrong locations and unclear results.',
    whyItMatters:
      'Paid campaigns should put your business in front of people in your actual service area who are likely to care — and send them to a website or WhatsApp flow ready to receive them.',
    solutionSummary:
      'Structured Meta and Google campaign setup, geographic and interest targeting, budget pacing, and plain-English updates on what the campaign is showing.',
    visualType: 'campaign-pacing',
    visualLabel: 'Campaign Structure & Landing Handoff',
    connectedSlugs: ['ad-creation', 'web-development'],
  },
  'social-media': {
    problem:
      'Inconsistent posting, outdated bios, and mismatched graphics make an active business look neglected when a customer checks Instagram or LinkedIn.',
    whyItMatters:
      'Customers routinely check social profiles to verify that a business is real, active, and trustworthy. Calm, consistent publishing builds familiarity over time.',
    solutionSummary:
      'A steady monthly publishing rhythm, organized profile highlights, cohesive visual templates, and straightforward captions aligned with your actual work.',
    visualType: 'social-rhythm',
    visualLabel: 'Concept Presentation — Consistent Profile & Feed Rhythm',
    connectedSlugs: ['video-editing', 'digital-marketing'],
  },
  'digital-marketing': {
    problem:
      'Having a website, a social page, and a Google listing that do not connect — or contain conflicting hours, numbers, and descriptions — confuses both search engines and customers.',
    whyItMatters:
      'Discovery happens across multiple touchpoints. When your Google Business Profile, website structure, and brand messaging reinforce each other, customers find you and trust you faster.',
    solutionSummary:
      'A practical presence review, Google Business Profile optimization, local search alignment, and clear messaging connecting discovery directly to customer enquiries.',
    visualType: 'search-profile',
    visualLabel: 'Illustrative Customer-Search & Profile Alignment (Not Live Rankings)',
    connectedSlugs: ['web-development', 'social-media'],
  },
  'influencer-marketing': {
    problem:
      'Working with random accounts based solely on follower numbers often brings irrelevant views without genuine local interest or trust.',
    whyItMatters:
      'People listen to creators whose taste, location, and everyday content already match their own lives. Fit and clarity matter far more than vanity numbers.',
    solutionSummary:
      'Careful creator discovery focused on audience relevance, structured outreach, clear content briefs, and deliverable review before anything goes live.',
    visualType: 'creator-fit',
    visualLabel: 'Creator Alignment & Collaboration Workflow',
    connectedSlugs: ['video-editing', 'paid-promotions'],
  },
};
