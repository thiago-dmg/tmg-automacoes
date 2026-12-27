import { Project, ProjectCategory } from '../models/project.model';

export type ProjectFilter = 'todos' | ProjectCategory;

export function filterProjectsByCategory(
  projects: readonly Project[],
  filter: ProjectFilter,
): readonly Project[] {
  if (filter === 'todos') {
    return projects;
  }

  return projects.filter((project) => project.categories.includes(filter));
}
