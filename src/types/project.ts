/**
 * Zenova Enterprises — Verified Project & Portfolio Types
 */

export type ProjectType =
  | 'Website Project'
  | 'Website Demonstration'
  | 'Website Concept'
  | 'Project under development';

export type ProjectVerificationStatus =
  | 'verified_live'
  | 'verified_repo'
  | 'unverified';

export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  categoryPill: string;
  shortDescription: string;
  fullDescription: string;
  designDirection: string;
  projectType: ProjectType;
  status: 'Completed' | 'Active' | 'In Development';
  liveUrl: string;
  repoUrl?: string;
  coverImage: string;
  desktopPreview: string;
  desktopMedium: string;
  mobilePreview: string;
  features: string[];
  techStack: string[];
  featured: boolean;
  displayOrder: number;
  verificationStatus: ProjectVerificationStatus;
  year: string;
}
