import {
  Component,
  inject,
  input,
  signal
} from '@angular/core';

import {
  Project,
  ProjectStatus
} from '../../models/project.model';

import {
  Language
} from '../../../../core/services/language';

import {
  TranslationKey
} from '../../../../core/i18n/translations';

@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [],
  templateUrl: './project-card.html',
  styleUrl: './project-card.scss'
})
export class ProjectCard {
  protected readonly i18n = inject(Language);

  readonly project = input.required<Project>();

  protected readonly detailsOpen = signal(false);

  protected readonly imageFailed = signal(false);

  protected readonly statusLabels:
    Record<ProjectStatus, TranslationKey> = {
      'En desarrollo': 'projects.development',
      'Completado': 'projects.completed',
      'En mantenimiento': 'projects.maintenance'
    };

  protected toggleDetails(): void {
    this.detailsOpen.update(value => !value);
  }

  protected handleImageError(): void {
    this.imageFailed.set(true);
  }
}
