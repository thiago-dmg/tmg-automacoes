import { Project } from '../models/project.model';

export interface ProjectRepository {
  listAll(): readonly Project[];
  findBySlug(slug: string): Project | undefined;
}
