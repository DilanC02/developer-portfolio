import { TranslationKey } from '../../../core/i18n/translations';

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
  readonly description: TranslationKey;
  readonly details: TranslationKey;
  readonly category: ProjectCategory;
  readonly status: ProjectStatus;
  readonly image: string;
  readonly imageAlt: TranslationKey;
  readonly technologies: readonly string[];
  readonly features: readonly TranslationKey[];
  readonly repositoryUrl: string;
  readonly demoUrl?: string;
  readonly featured: boolean;
}
