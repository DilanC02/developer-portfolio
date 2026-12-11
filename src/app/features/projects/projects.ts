import {
  Component,
  computed,
  inject,
  signal
} from '@angular/core';

import {
  ProjectCard
} from './components/project-card/project-card';

import { PROJECTS } from './data/projects.data';

import {
  ProjectFilter
} from './models/project.model';

import {
  Language
} from '../../core/services/language';

import {
  TranslationKey
} from '../../core/i18n/translations';

import {
  Reveal
} from '../../shared/directives/reveal';

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [
    ProjectCard,
    Reveal
  ],
  templateUrl: './projects.html',
  styleUrl: './projects.scss'
})
export class Projects {
  protected readonly i18n = inject(Language);

  protected readonly projects = PROJECTS;

  protected readonly categories:
    readonly ProjectFilter[] = [
      'Todos',
      'Frontend',
      'Backend',
      'Full Stack',
      'Python'
    ];

  protected readonly filterLabels:
    Record<ProjectFilter, TranslationKey> = {
      'Todos': 'projects.all',
      'Frontend': 'projects.frontend',
      'Backend': 'projects.backend',
      'Full Stack': 'projects.fullStack',
      'Python': 'projects.python'
    };

  protected readonly activeFilter =
    signal<ProjectFilter>('Todos');

  protected readonly filteredProjects = computed(() => {
    const filter = this.activeFilter();

    if (filter === 'Todos') {
      return this.projects;
    }

    if (filter === 'Python') {
      return this.projects.filter(project =>
        project.technologies.includes('Python')
      );
    }

    return this.projects.filter(
      project => project.category === filter
    );
  });

  protected readonly projectCount = computed(
    () => this.filteredProjects().length
  );

  protected selectFilter(filter: ProjectFilter): void {
    this.activeFilter.set(filter);
  }

  protected resetFilters(): void {
    this.activeFilter.set('Todos');
  }
}
