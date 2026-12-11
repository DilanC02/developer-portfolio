import {
  Component,
  inject
} from '@angular/core';

import {
  Language
} from '../../../core/services/language';

import {
  LanguageCode,
  LanguageOption
} from '../../../core/i18n/language.model';

@Component({
  selector: 'app-language-toggle',
  standalone: true,
  imports: [],
  templateUrl: './language-toggle.html',
  styleUrl: './language-toggle.scss'
})
export class LanguageToggle {
  protected readonly i18n = inject(Language);

  protected readonly options:
    readonly LanguageOption[] = [
      {
        code: 'es',
        label: 'Español',
        shortLabel: 'ES'
      },
      {
        code: 'en',
        label: 'English',
        shortLabel: 'EN'
      }
    ];

  protected selectLanguage(
    language: LanguageCode
  ): void {
    this.i18n.setLanguage(language);
  }
}
