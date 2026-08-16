import type { PageLoadEvent } from './$types';
import { getProject, getAdjacentProjects } from '$lib/data/projects';
import { error } from '@sveltejs/kit';

export function load({ params }: PageLoadEvent) {
  const project = getProject(params.slug);
  if (!project) {
    error(404, 'Project not found');
  }

  const adjacent = getAdjacentProjects(params.slug);

  return {
    project,
    prevProject: adjacent.prev,
    nextProject: adjacent.next
  };
}
