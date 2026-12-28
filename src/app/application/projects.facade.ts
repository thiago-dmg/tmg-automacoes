import { Injectable, computed, inject, signal } from '@angular/core';
import { ProjectFilter, filterProjectsByCategory } from '../domain/rules/filter-projects';
import { StaticProjectRepository } from '../infrastructure/static-project.repository';

@Injectable({ providedIn: 'root' })
export class ProjectsFacade {
  private readonly repository = inject(StaticProjectRepository);

  readonly allProjects = this.repository.listAll();
  readonly activeFilter = signal<ProjectFilter>('todos');

  readonly filteredProjects = computed(() =>
    filterProjectsByCategory(this.allProjects, this.activeFilter()),
  );

  setFilter(filter: ProjectFilter): void {
    this.activeFilter.set(filter);
  }
}
