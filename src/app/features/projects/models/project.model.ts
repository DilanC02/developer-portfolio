export type ProjectCategory =
  | 'Frontend'
  | 'Backend'
  | 'Full Stack';

export type ProjectFilter =
  | 'Todos'
  | ProjectCategory
  | 'Python';

export type ProjectStatus =
  | 'En desarrollo'
  | 'Completado'
  | 'En mantenimiento';

export interface Project {
  readonly id: number;
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly details: string;
  readonly category: ProjectCategory;
  readonly status: ProjectStatus;
  readonly image: string;
  readonly imageAlt: string;
  readonly technologies: readonly string[];
  readonly features: readonly string[];
  readonly repositoryUrl: string;
  readonly demoUrl?: string;
  readonly featured: boolean;
}
