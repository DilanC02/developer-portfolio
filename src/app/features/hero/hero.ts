import {
  Component,
  inject
} from '@angular/core';

import {
  Language
} from '../../core/services/language';

import {
  Reveal
} from '../../shared/directives/reveal';

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [Reveal],
  templateUrl: './hero.html',
  styleUrl: './hero.scss'
})
export class Hero {
  protected readonly i18n = inject(Language);

  protected readonly profile = {
    name: 'Dilan Calderón',
    avatar: 'images/avatar.webp',
    github: 'https://github.com/DilanC02'
  };
}
