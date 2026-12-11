import { Component, inject } from '@angular/core';

import { Language } from '../../core/services/language';

import { TranslationKey } from '../../core/i18n/translations';

interface Technology {
  readonly name: string;
  readonly abbreviation: string;
  readonly category: TranslationKey;
  readonly color: string;
}

@Component({
  selector: 'app-skills',
  standalone: true,
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.scss',
})
export class Skills {
  protected readonly i18n = inject(Language);

  protected readonly technologies: readonly Technology[] = [
    {
      name: 'Angular',
      abbreviation: 'A',
      category: 'skills.framework',
      color: '#e11d48',
    },
    {
      name: 'TypeScript',
      abbreviation: 'TS',
      category: 'skills.language',
      color: 'var(--color-primary)',
    },
    {
      name: 'JavaScript',
      abbreviation: 'JS',
      category: 'skills.language',
      color: '#ca8a04',
    },
    {
      name: 'Python',
      abbreviation: 'Py',
      category: 'skills.language',
      color: '#3776ab',
    },
    {
      name: 'HTML5',
      abbreviation: '5',
      category: 'skills.frontend',
      color: '#ea580c',
    },
    {
      name: 'CSS3',
      abbreviation: 'CSS',
      category: 'skills.styles',
      color: 'var(--color-primary)',
    },
    {
      name: 'SCSS',
      abbreviation: 'S',
      category: 'skills.styles',
      color: '#db2777',
    },
    {
      name: 'Git',
      abbreviation: 'Git',
      category: 'skills.versionControl',
      color: '#ea580c',
    },
    {
      name: 'GitHub',
      abbreviation: 'GH',
      category: 'skills.platform',
      color: 'var(--color-text)',
    },
    {
      name: 'Vitest',
      abbreviation: 'VT',
      category: 'skills.testing',
      color: '#65a30d',
    },
    {
      name: 'GitHub Actions',
      abbreviation: 'GA',
      category: 'skills.automation',
      color: 'var(--color-primary)',
    },
    {
      name: 'GitHub Pages',
      abbreviation: 'GP',
      category: 'skills.deployment',
      color: 'var(--color-text-muted)',
    },
  ];
}
