import {
  Component,
  inject
} from '@angular/core';

import { Skills } from '../skills/skills';

import { Education } from '../education/education';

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
  selector: 'app-about',
  standalone: true,
  imports: [
    Skills,
    Education,
    Reveal
  ],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class About {
  protected readonly i18n = inject(Language);

  protected readonly values:
    readonly TranslationKey[] = [
      'about.curiosity',
      'about.discipline',
      'about.creativity',
      'about.learning'
    ];

  protected readonly developerCode = [
    'const developer = {',
    '  name: "Dilan Calderón",',
    '  role: "CS Student",',
    '  country: "Ecuador",',
    '  learning: true,',
    '  building: true',
    '};'
  ].join('\n');
}
