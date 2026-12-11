import {
  Component,
  inject,
  signal
} from '@angular/core';

import {
  ThemeToggle
} from '../../shared/components/theme-toggle/theme-toggle';

import {
  LanguageToggle
} from '../../shared/components/language-toggle/language-toggle';

import {
  Language
} from '../../core/services/language';

import {
  Scroll,
  SectionId
} from '../../core/services/scroll';

import {
  TranslationKey
} from '../../core/i18n/translations';

interface NavigationItem {
  readonly id: SectionId;
  readonly href: string;
  readonly label: TranslationKey;
}

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    ThemeToggle,
    LanguageToggle
  ],
  templateUrl: './header.html',
  styleUrl: './header.scss'
})
export class Header {
  protected readonly i18n = inject(Language);

  protected readonly scroll = inject(Scroll);

  protected readonly menuOpen = signal(false);

  protected readonly navigation:
    readonly NavigationItem[] = [
      {
        id: 'inicio',
        href: '#inicio',
        label: 'nav.home'
      },
      {
        id: 'sobre-mi',
        href: '#sobre-mi',
        label: 'nav.about'
      },
      {
        id: 'habilidades',
        href: '#habilidades',
        label: 'nav.skills'
      },
      {
        id: 'educacion',
        href: '#educacion',
        label: 'nav.education'
      },
      {
        id: 'proyectos',
        href: '#proyectos',
        label: 'nav.projects'
      },
      {
        id: 'contacto',
        href: '#contacto',
        label: 'nav.contact'
      }
    ];

  protected toggleMenu(): void {
    this.menuOpen.update(value => !value);
  }

  protected closeMenu(): void {
    this.menuOpen.set(false);
  }
}
