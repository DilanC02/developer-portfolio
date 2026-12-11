import { Component, input, signal } from '@angular/core';

import { Project } from '../../models/project.model';

@Component({
  selector: 'app-project-card',
  standalone: true,
  imports: [],
  templateUrl: './project-card.html',
  styleUrl: './project-card.scss'
})
export class ProjectCard {
  readonly project = input.required<Project>();

  protected readonly detailsOpen = signal(false);

  protected readonly imageFailed = signal(false);

  protected toggleDetails(): void {
    this.detailsOpen.update(value => !value);
  }

  protected handleImageError(): void {
    this.imageFailed.set(true);
  }
}
