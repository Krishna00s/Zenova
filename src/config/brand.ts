/**
 * Zenova Enterprises — Brand Identity & Positioning Architecture
 * 
 * Positioning: DON'T COMPETE. STAND APART.
 * Identity: Web • Content • Creative • Growth
 * Foundational Philosophy: Build something meaningful. Make people notice it. Give it room to grow.
 */

export const BRAND_CONFIG = {
  name: 'Zenova Enterprises',
  shortName: 'Zenova',
  legalName: 'Zenova Enterprises',
  
  // Core Positioning
  positioning: "DON'T COMPETE. STAND APART.",
  
  // Public-facing Identity Pillars
  identity: {
    pillars: ['Web', 'Content', 'Creative', 'Growth'],
    tagline: 'Web • Content • Creative • Growth',
    headline: "Don't Compete. Stand Apart.",
    subheadline: 'We build websites, create content, and help businesses get noticed.',
  },

  // Foundational Philosophy
  philosophy: {
    summary: 'Build something meaningful. Make people notice it. Give it room to grow.',
    mission: 'We help businesses present themselves clearly, reach the right people, and build lasting recognition by working directly with the owners behind them.',
  },

  // Core Operating Values (Natural, Grounded, Human)
  principles: [
    {
      title: 'No fake promises.',
      description: 'We only take on work we can execute properly. If something is outside our scope or needs a different approach, we tell you upfront.',
    },
    {
      title: 'Good work matters.',
      description: 'Clear websites that load fast, videos that hold attention, and campaigns built around real customer behavior — without empty buzzwords.',
    },
    {
      title: 'Real people.',
      description: 'You talk directly with the people building your website, editing your videos, and running your campaigns. No layers of middle management.',
    },
    {
      title: 'We keep improving.',
      description: 'Launch is the starting line. Where ongoing support is agreed, we review what customers respond to and refine your presence over time.',
    },
  ],

  // Metadata Defaults
  meta: {
    title: "Zenova Enterprises — Don't Compete. Stand Apart.",
    titleTemplate: "%s | Zenova Enterprises",
    description: "Zenova helps businesses stand apart with custom websites, video production, branding, and digital growth campaigns. Direct communication, honest work.",
  },
} as const;
