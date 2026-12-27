import { Injectable } from '@angular/core';
import { Project } from '../domain/models/project.model';
import { ProjectRepository } from '../domain/ports/project.repository';
import { PROJECTS_DATA } from './data/projects.data';

@Injectable({ providedIn: 'root' })
export class StaticProjectRepository implements ProjectRepository {
  listAll(): readonly Project[] {
    return PROJECTS_DATA;
  }

  findBySlug(slug: string): Project | undefined {
    return PROJECTS_DATA.find((project) => project.slug === slug);
  }
}
