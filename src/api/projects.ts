import { PROJECTS, getFeaturedProjects, getProjectBySlug as findProjectBySlug } from '../config/projects';
import { Project } from '../types/project';

export async function getProjects(filter?: { category?: string; isFeatured?: boolean }): Promise<Project[]> {
  let result = [...PROJECTS];
  if (filter?.category) {
    result = result.filter((p) => p.category === filter.category);
  }
  if (filter?.isFeatured !== undefined) {
    result = result.filter((p) => p.featured === filter.isFeatured);
  }
  return result;
}

export async function getFeatured(): Promise<Project[]> {
  return getFeaturedProjects();
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const found = findProjectBySlug(slug);
  return found || null;
}
